with Hood.Population.Books;
with Hood.Population.Kit;
with Hood.Population.Crews;
with Hood.Population.Orders;
with Hood.Population.Walk;
with Hood.Population.Transport;
with Hood.Population.Roads;
with Hood.Population.Law;

package body Hood.Population.Fbi is

   use Hood.Population.Kit;

   function Line (K : Line_Kind; A, B, C, D : Integer_32 := 0) return Line_Rec is (K, A, B, C, D);

   Search_Offset : constant Long_Float := 0.0;
   --  Standard rules search from the first point only (fbi.ts:22 SEARCH_POINTS [0]).

   --  Work lists (package level: no stack, no elaboration code).
   Max_List : constant := 1024;
   type Id_List is array (1 .. Max_List) of Integer_32;
   type Score_List is array (1 .. Max_List) of Long_Float;
   Claimed  : array (Integer_32 range 0 .. Hood.City.Max_Buildings - 1) of Integer_32;
   Agents   : Id_List;
   Search_B : Id_List;
   Search_V : Score_List;
   Raid_B   : Id_List;
   Found    : Id_List;

   ---------------------------------------------------------------------
   --  Sites
   ---------------------------------------------------------------------

   function Gang_Live (S : Population_State; G : Gang_Ref) return Boolean is
     (G /= 0 and then not S.Gangs (G).Eliminated);

   function Operation (S : Population_State; C : Hood.City.City_State; B : Integer_32) return Boolean is
     (Live (C, B) and then Gang_Live (S, S.Extra (B).Owner_Gang)
      and then C.Buildings (B).Kind_Of /= T_Office and then not S.Extra (B).Is_HQ
      and then Class_Of (C, B) not in Empty | Municipal
      and then S.Extra (B).State not in B_Destroyed | B_Empty
      and then S.Extra (B).Fbi_Closed_Week < 0);
   --  fbi.ts:61-65.

   function Suspicious (S : Population_State; C : Hood.City.City_State; B : Integer_32) return Boolean is
     (Operation (S, C, B) and then S.Extra (B).State = B_Trading and then Class_Of (C, B) = Illegal);
   --  fbi.ts:67-71; no stock or laundering until item 8.

   function Cover (S : Population_State; B : Integer_32) return Long_Float is
     (if S.Extra (B).Front_Of = No_Id then 0.0 else 0.6);
   --  citygen.ts:208 cover 0; behind a front a fair fit 0.6: the fronts'
   --  fit table is not carried (proposed, unproven).

   function Headquarters (S : Population_State; C : Hood.City.City_State; G : Gang_Id) return Integer_32 is
   begin
      for B in Integer_32 range 0 .. C.Building_Count - 1 loop
         if Live (C, B) and then S.Extra (B).Is_HQ and then S.Extra (B).Owner_Gang = G
           and then S.Extra (B).State /= B_Destroyed
         then
            return B;
         end if;
      end loop;
      return No_Id;
   end Headquarters;
   --  fbi.ts:86-88.

   function Arrest_Due (S : Population_State; C : Hood.City.City_State; B : Integer_32) return Boolean is
     (Live (C, B) and then Gang_Live (S, S.Extra (B).Owner_Gang) and then S.Extra (B).Is_HQ
      and then S.Extra (B).State /= B_Destroyed
      and then S.Gangs (S.Extra (B).Owner_Gang).Fbi_Raid_Week >= 0
      and then S.Week >= S.Gangs (S.Extra (B).Owner_Gang).Fbi_Raid_Week);
   --  fbi.ts:90-94.

   function Available (S : Population_State; P : Integer_32) return Boolean is
     (S.People (P).Kind = R_Fbi and then S.People (P).Status = Active and then S.People (P).SO = SO_None
      and then S.People (P).Order = No_Id
      and then (S.People (P).Escape = No_Id or else S.Incidents (Integer (S.People (P).Escape)).Week /= S.Week)
      and then S.People (P).Response = No_Id and then S.People (P).Shock = No_Id);
   --  fbi.ts:78-81.

   function Assignment_Valid (S : Population_State; C : Hood.City.City_State; P : Integer_32) return Boolean is
      B : constant Integer_32 := S.People (P).Job_Building;
   begin
      case S.People (P).Job is
         when J_None => return False;
         when J_Arrest => return Arrest_Due (S, C, B);
         when J_Search =>
            return Operation (S, C, B) and then Suspicious (S, C, B) and then not S.Extra (B).Discovered;
         when J_Raid =>
            return Operation (S, C, B) and then S.Extra (B).Discovered and then S.Extra (B).Fbi_Raid_Week >= 0
              and then S.Week >= S.Extra (B).Fbi_Raid_Week;
      end case;
   end Assignment_Valid;
   --  fbi.ts:96-103.

   procedure Release (S : in out Population_State; P : Integer_32) is
   begin
      S.People (P).Job := J_None;
      S.People (P).Job_Building := No_Id;
      if S.People (P).SO = SO_None and then S.People (P).Order = No_Id and then S.People (P).Response = No_Id
        and then S.People (P).Shock = No_Id
      then
         Hood.Population.Walk.Clear_Destination (S, P);
      end if;
   end Release;
   --  fbi.ts:105-108.

   procedure Investigator_Lost (S : in out Population_State; P : Integer_32) is
   begin
      if S.People (P).Job = J_Search and then S.People (P).Job_Building /= No_Id then
         S.Extra (S.People (P).Job_Building).Fbi_Searched_Week := S.Week;
      end if;
   end Investigator_Lost;
   --  fbi.ts:325-328.

   procedure Work_Position
     (S : Population_State; C : Hood.City.City_State; B : Integer_32; X, Y : out Long_Float)
   is
      DX, DY : Long_Float;
      F : constant Integer_32 := (if S.Extra (B).Front_Of /= No_Id and then Live (C, S.Extra (B).Front_Of)
                                  then S.Extra (B).Front_Of else B);
      Blk : constant Hood.City.Block_Rec := C.Blocks (C.Buildings (F).Block);
      RX : constant Long_Float := Long_Float (Block_Rect_X (Blk));
      RY : constant Long_Float := Long_Float (Block_Rect_Y (Blk));
      RW : constant Long_Float := Long_Float (Block_Rect_W (Blk));
      RH : constant Long_Float := Long_Float (Block_Rect_H (Blk));
   begin
      Hood.Population.Walk.Door (S, C, B, DX, DY);
      if DY < RY or else DY > RY + RH then
         X := Long_Float'Max (RX + 1.0, Long_Float'Min (RX + RW - 1.0, DX + Search_Offset));
         Y := DY;
      else
         X := DX;
         Y := Long_Float'Max (RY + 1.0, Long_Float'Min (RY + RH - 1.0, DY + Search_Offset));
      end if;
   end Work_Position;
   --  fbi.ts:110-115.

   procedure Normalize (S : in out Population_State; C : Hood.City.City_State) is
   begin
      for B in Integer_32 range 0 .. C.Building_Count - 1 loop
         if S.Extra (B).Discovered and then Operation (S, C, B) then
            if S.Extra (B).Fbi_Found_Week < 0 then
               S.Extra (B).Fbi_Found_Week := S.Week;
            end if;
            if S.Extra (B).Fbi_Raid_Week < 0 then
               S.Extra (B).Fbi_Raid_Week := S.Extra (B).Fbi_Found_Week + 1;
            end if;
         end if;
      end loop;
   end Normalize;
   --  fbi.ts:83-85.

   ---------------------------------------------------------------------
   --  Rackets (fbi.ts:299-322)
   ---------------------------------------------------------------------

   function Racket_Event_Suspicion (S : Population_State; B : Integer_32) return Integer_32 is
     (if S.Extra (B).Front_Of = No_Id then Racket_Suspicion * 4 else Racket_Suspicion * 2);

   function Racket_Rule
     (S : Population_State; C : Hood.City.City_State; B : Integer_32; Zeal : Integer_32) return Boolean
   is
      K : constant Type_Id := C.Buildings (B).Kind_Of;
      M : constant Integer_32 := S.Extra (B).Manager;
      G : Gang_Ref;
   begin
      if K = T_Card_Games or else K = T_Dice_Game or else K = T_Grifters or else K = T_Office then
         return False;
      end if;
      if M = No_Id or else S.People (M).Kind /= R_Hood or else S.People (M).Status = Dead then
         return False;
      end if;
      G := S.People (M).Gang;
      if G = 0 then
         return False;
      end if;
      return Zeal + Racket_Event_Suspicion (S, B) + S.Gangs (G).Fbi_Week_Rise >
        Racket_Investigation_Bar + Skill_Byte (Stars (S.People (M), Business))
        + Skill_Byte (Stars (S.People (M), Organization));
   end Racket_Rule;

   function Zeal_Now (S : Population_State) return Integer_32 is
     (if S.Fbi_Zeal >= 0 then S.Fbi_Zeal else 128);

   procedure Agent_Zeal
     (S : in out Population_State; Main : in out Hood.Random.Mulberry; P : Integer_32; Z : out Integer_32)
   is
      R : Integer_32;
   begin
      if S.People (P).Agent_Zeal < 0 then
         Int (S, Main, 0, 127, R);
         S.People (P).Agent_Zeal := 128 + R;
      end if;
      Z := S.People (P).Agent_Zeal;
   end Agent_Zeal;

   ---------------------------------------------------------------------
   --  Arrests
   ---------------------------------------------------------------------

   type Mate_List is array (1 .. Max_Crew_Members + 1) of Integer_32;

   procedure Team_Mates (S : Population_State; P : Integer_32; List : out Mate_List; N : out Integer_32) is
      Slot : Integer_32;
   begin
      List := [others => No_Id];
      N := 0;
      if S.People (P).Team = No_Id then
         return;
      end if;
      Slot := Hood.Population.Crews.Slot_Of (S, S.People (P).Team);
      if Slot = No_Id or else S.Crews (Slot).Lieutenant /= P then
         return;
      end if;
      for Q in Integer_32 range 0 .. S.Count - 1 loop
         if Q /= P and then S.People (Q).Team = S.People (P).Team
           and then S.People (Q).Gang = S.People (P).Gang and then S.People (Q).Status = Active
           and then Dist (S.People (Q).X, S.People (Q).Y, S.People (P).X, S.People (P).Y) <= Arrest_Group_Metres
           and then N < Integer_32 (List'Last)
         then
            N := N + 1;
            List (Integer (N)) := Q;
         end if;
      end loop;
   end Team_Mates;
   --  fbi.ts:775-781: a lieutenant's men within 26 m go with him.

   procedure Arrest_Contest
     (S : in out Population_State; Main : in out Hood.Random.Mulberry; P : Integer_32;
      Edge : Integer_32; Outcome : out Arrest_Outcome)
   is
      R, Score : Integer_32;
   begin
      Int (S, Main, 0, 31, R);
      Score := Edge + R + Int_Byte (Stars (S.People (P), Intelligence)) - 16;
      Outcome := (if Score < 20 then Resists elsif Score > 128 then Arrested else Breaks_Away);
   end Arrest_Contest;
   --  fbi.ts:763-766.

   procedure Push_Crime
     (S : in out Population_State; G : Gang_Ref; P : Integer_32; Kind : Crime_Kind;
      B : Integer_32; Agent : Integer_32; Charge : Boolean)
   is
      W : Witness_List := [others => No_Id];
      N : Integer_32 := 0;
   begin
      if Agent /= No_Id then
         W (1) := Agent;
         N := 1;
      end if;
      if S.Crime_Count = Max_Crimes then
         S.Crimes (1 .. Max_Crimes - 1) := S.Crimes (2 .. Max_Crimes);
         S.Crime_Count := Max_Crimes - 1;
      end if;
      S.Crime_Count := S.Crime_Count + 1;
      S.Crimes (Integer (S.Crime_Count)) :=
        (Id => S.Crime_Seq, Week => S.Week, Gang => G, Perp => P, Kind => Kind, Building => B,
         Victim => No_Id, Witness_Count => N, Witnesses => W, Risk => 0.75, Reported => True,
         Charge => Charge, Order => No_Id);
      S.Crime_Seq := S.Crime_Seq + 1;
   end Push_Crime;

   function Latest_Crime_Kind (S : Population_State; P : Integer_32) return Crime_Kind is
   begin
      for I in reverse 1 .. Integer (S.Crime_Count) loop
         if S.Crimes (I).Perp = P then
            return S.Crimes (I).Kind;
         end if;
      end loop;
      return C_Racketeering;
   end Latest_Crime_Kind;
   --  fbi.ts:497-500.

   procedure Out_Of_Car (S : in out Population_State; C : Hood.City.City_State; P : Integer_32) is
      X, Y : Long_Float;
   begin
      if S.People (P).Vehicle = No_Id then
         return;
      end if;
      Hood.Population.Transport.Dismount (S, P);
      if Hood.Population.Roads.On_Road (C, S.People (P).X, S.People (P).Y) then
         X := S.People (P).X;
         Y := S.People (P).Y;
         Hood.Population.Roads.Pavement_Beside (C, X, Y);
         S.People (P).X := X;
         S.People (P).Y := Y;
      end if;
   end Out_Of_Car;
   --  fbi.ts:457-461.

   procedure Take_Away (S : in out Population_State; C : Hood.City.City_State; P : Integer_32) is
   begin
      Out_Of_Car (S, C, P);
      Hood.Population.Law.Note_Member_Loss (S, S.People (P).Gang, P);
      S.People (P).Status := Arrested;
      S.People (P).Building := No_Id;
      S.People (P).In_Vehicle := False;
      S.People (P).Order := No_Id;
      S.People (P).SO := SO_None;
      Hood.Population.Walk.Clear_Destination (S, P);
   end Take_Away;

   procedure Take_Into_Custody
     (S : in out Population_State; C : Hood.City.City_State; P : Integer_32; G : Gang_Ref;
      Kind : Crime_Kind; B : Integer_32; Agent : Integer_32)
   is
   begin
      Take_Away (S, C, P);
      Push_Crime (S, G, P, Kind, B, Agent, Charge => True);
   end Take_Into_Custody;
   --  fbi.ts:462-469.

   procedure Street_Arrest
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry;
      Officer, P : Integer_32; Outcome : out Arrest_Outcome)
   is
      Squad, N, Q, Office : Integer_32 := 0;
      Mates : Mate_List;
      G : constant Gang_Ref := S.People (P).Gang;
      X, Y : Long_Float;
   begin
      Out_Of_Car (S, C, P);
      for O in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (O).Kind = S.People (Officer).Kind and then S.People (O).Status = Active
           and then Dist (S.People (O).X, S.People (O).Y, S.People (P).X, S.People (P).Y) <= 26.0
         then
            Squad := Squad + 1;
         end if;
      end loop;
      Team_Mates (S, P, Mates, N);
      Arrest_Contest (S, Main, P, Arrest_Edge (Integer_32'Max (1, Squad), N), Outcome);
      case Outcome is
         when Arrested =>
            for K in 0 .. Integer (N) loop
               Q := (if K = 0 then P else Mates (K));
               Take_Away (S, C, Q);
               Report (S, G, Line (M_Arrested_By, Q, Officer));
            end loop;
         when Resists =>
            S.People (P).SO := SO_Assault;
            S.People (P).SO_Target := Officer;
            S.People (P).SO_Has_Pos := False;
            Report (S, G, Line (M_Resisted, P));
         when Breaks_Away =>
            S.People (P).Order := No_Id;
            S.People (P).SO := SO_None;
            Office := (if G /= 0 then Headquarters (S, C, G) else No_Id);
            if Office /= No_Id then
               Hood.Population.Walk.Door (S, C, Office, X, Y);
               Hood.Population.Transport.Set_Destination (S, C, P, X, Y);
            else
               Hood.Population.Walk.Clear_Destination (S, P);
            end if;
            Report (S, G, Line (M_Broke_Away, P));
      end case;
   end Street_Arrest;
   --  fbi.ts:783-813.

   procedure Raid_Headquarters
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry;
      B : Integer_32; Agent : Integer_32)
   is
      G : constant Gang_Ref := S.Extra (B).Owner_Gang;
      DX, DY : Long_Float;
      Fn : Integer := 0;
      Squad, N, N2 : Integer_32 := 0;
      Taken, Resisted, Escaped : Integer_32 := 0;
      Boss_Taken : Boolean := False;
      Mates, Mates2 : Mate_List;
      Outcome : Arrest_Outcome;

      procedure Arrest (P : Integer_32) is
         Kind : Crime_Kind;
      begin
         if S.People (P).Status /= Active then
            return;
         end if;
         Kind := (if not S.People (P).Warrant then C_Extort
                  elsif S.People (P).Kind = R_Accountant then C_Tax_Evasion
                  else Latest_Crime_Kind (S, P));
         Take_Into_Custody (S, C, P, G, Kind, B, Agent);
         S.People (P).Warrant := False;
         Taken := Taken + 1;
         if P = S.Gangs (G).Boss then
            Boss_Taken := True;
         end if;
      end Arrest;
   begin
      if G = 0 or else S.Gangs (G).Fbi_Raid_Week < 0 then
         return;
      end if;
      S.Gangs (G).Fbi_Raid_Week := -1;
      Hood.Population.Walk.Door (S, C, B, DX, DY);
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Gang = G and then S.People (P).Status = Active
           and then (S.People (P).Building = B
                     or else (not S.People (P).In_Vehicle
                              and then Dist (S.People (P).X, S.People (P).Y, DX, DY) <= Raid_Reach))
           and then Fn < Found'Last
         then
            Fn := Fn + 1;
            Found (Fn) := P;
         end if;
      end loop;
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Kind = R_Fbi and then S.People (P).Status = Active
           and then S.People (P).Job = J_Arrest and then S.People (P).Job_Building = B
         then
            Squad := Squad + 1;
         end if;
      end loop;
      Squad := Integer_32'Max (1, Squad);
      for K in 1 .. Fn loop
         declare
            P : constant Integer_32 := Found (K);
         begin
            if S.People (P).Status = Active then
               Team_Mates (S, P, Mates, N);
               Arrest_Contest (S, Main, P, Arrest_Edge (Squad, N), Outcome);
               case Outcome is
                  when Arrested =>
                     Team_Mates (S, P, Mates2, N2);
                     Arrest (P);
                     for J in 1 .. Integer (N2) loop
                        Arrest (Mates2 (J));
                     end loop;
                  when Resists =>
                     Resisted := Resisted + 1;
                     if Agent /= No_Id and then S.People (Agent).Status = Active then
                        S.People (P).SO := SO_Assault;
                        S.People (P).SO_Target := Agent;
                        S.People (P).SO_Has_Pos := False;
                     end if;
                  when Breaks_Away =>
                     Escaped := Escaped + 1;
               end case;
            end if;
         end;
      end loop;
      Log (S, Line (G_Fbi_Raid_Office, G, Taken, (if Boss_Taken then 1 else 0)));
      Report (S, G, Line (M_Fbi_Raided_Office, Taken, (if Boss_Taken then 1 else 0), Resisted, Escaped));
   end Raid_Headquarters;
   --  fbi.ts:832-875.

   procedure Raid_Site
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry;
      B : Integer_32; Agent : Integer_32)
   is
      G : constant Gang_Ref := S.Extra (B).Owner_Gang;
      M : constant Integer_32 := S.Extra (B).Manager;
      H : constant Integer_32 := S.Extra (B).Hides;
      Arrests : Integer_32 := 0;
      DX, DY : Long_Float;
      Ok : Boolean;

      procedure Arrest (P : Integer_32) is
      begin
         Take_Away (S, C, P);
         S.People (P).Wanted := Long_Float'Min (100.0, S.People (P).Wanted + 25.0);
         Arrests := Arrests + 1;
         if G /= 0 then
            Push_Crime (S, G, P, C_Illegal_Business, B, Agent, Charge => False);
         end if;
      end Arrest;
   begin
      if not Operation (S, C, B) then
         return;
      end if;
      Hood.Population.Walk.Door (S, C, B, DX, DY);
      if M /= No_Id then
         if S.People (M).Status = Active and then S.People (M).Gang = G
           and then S.People (M).Building = B
         then
            S.People (M).X := DX;
            S.People (M).Y := DY;
            Arrest (M);
         end if;
         if G /= 0 and then S.People (M).Gang = G and then S.People (M).Status /= Dead
           and then not Hood.Population.Crews.In_Pool (S, G, M) and then S.People (M).Team = No_Id
         then
            Hood.Population.Crews.Join_Pool (S, G, M);
         end if;
         if S.People (M).Building = B then
            S.People (M).Building := No_Id;
         end if;
         S.Extra (B).Manager := No_Id;
      end if;
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Status = Active and then G /= 0 and then S.People (P).Gang = G
           and then Hood.Population.Orders.Guarding (S, C, P, B)
           and then Dist (S.People (P).X, S.People (P).Y, DX, DY) <= 12.0
         then
            Chance_F (S, Main, 0.5, Ok);
            if Ok then
               Arrest (P);
            end if;
         end if;
      end loop;
      Hood.Population.Orders.Stop_Guards (S, C, B);
      S.Extra (B).Police_Guard := False;
      if G /= 0 then
         S.Gangs (G).Evidence := Long_Float'Min (100.0, S.Gangs (G).Evidence + 12.0);
         S.Gangs (G).Suspicion := Long_Float'Min (100.0, S.Gangs (G).Suspicion + 8.0);
         Log (S, Line (G_Fbi_Raided, B, G));
      end if;
      S.Extra (B).Fbi_Closed_Week := S.Week;
      S.Extra (B).Discovered := True;
      if S.Extra (B).Fbi_Found_Week < 0 then
         S.Extra (B).Fbi_Found_Week := S.Week;
      end if;
      S.Extra (B).Fbi_Raid_Week := -1;
      if S.Extra (B).State /= B_Damaged then
         S.Extra (B).State := B_Ceased;
      end if;
      if H /= No_Id and then Live (C, H) and then S.Extra (H).State = B_Trading then
         S.Extra (H).State := B_Ceased;
      end if;
      S.City_Changed := True;
      Report (S, G, Line (M_Fbi_Closed, B, Arrests));
   end Raid_Site;
   --  fbi.ts:876-926. The guards are the men on guard at the site
   --  (Orders.Guarding) standing within 12 m; no stock until item 8.

   function Search_Site
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry;
      B : Integer_32; Agent : Integer_32) return Boolean
   is
      G : constant Gang_Ref := S.Extra (B).Owner_Gang;
      Z : Integer_32;
   begin
      Agent_Zeal (S, Main, Agent, Z);
      if not Racket_Rule (S, C, B, Z) then
         return False;
      end if;
      S.Extra (B).Discovered := True;
      S.Extra (B).Fbi_Suspicion := 100;
      S.Extra (B).Fbi_Found_Week := S.Week;
      S.Extra (B).Fbi_Raid_Week := S.Week + 1;
      Report (S, G, Line (M_Fbi_Found_Op, B));
      if G /= 0 and then S.Gangs (G).Player then
         Log (S, Line (G_Fbi_Located, G, S.Week + 1));
      end if;
      return True;
   end Search_Site;
   --  fbi.ts:184-197 (Standard rules).

   ---------------------------------------------------------------------
   --  During the week
   ---------------------------------------------------------------------

   procedure Assign
     (S : in out Population_State; C : Hood.City.City_State; P, B : Integer_32; Kind : Fbi_Job_Kind)
   is
      X, Y : Long_Float;
   begin
      S.People (P).Job := Kind;
      S.People (P).Job_Building := B;
      S.People (P).Job_Week := S.Week;
      S.People (P).Job_Point := 0;
      S.People (P).Job_Work := (if Kind = J_Search then Long_Float (Search_Minutes) else Long_Float (Raid_Minutes));
      S.People (P).In_Vehicle := False;
      S.People (P).Building := No_Id;
      Work_Position (S, C, B, X, Y);
      Hood.Population.Transport.Set_Destination (S, C, P, X, Y);
   end Assign;

   procedure Dispatch
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry)
   is
      An, Sn, Rn : Integer := 0;
      Next : Integer := 1;
      B, Cap : Integer_32;
      V : Long_Float;
      Office_Of : array (Gang_Id) of Integer_32;
      Done : Boolean;
   begin
      Normalize (S, C);
      for I in Integer_32 range 0 .. C.Building_Count - 1 loop
         Claimed (I) := 0;
      end loop;
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Kind = R_Fbi and then S.People (P).Job /= J_None then
            B := S.People (P).Job_Building;
            Cap := (if S.People (P).Job = J_Arrest then Arrest_Squad else 1);
            if S.People (P).Status /= Active then
               Investigator_Lost (S, P);
               Release (S, P);
            elsif not Assignment_Valid (S, C, P) or else Claimed (B) >= Cap then
               Release (S, P);
            else
               Claimed (B) := Claimed (B) + 1;
            end if;
         end if;
      end loop;
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Kind = R_Fbi and then Available (S, P) and then S.People (P).Job = J_None
           and then An < Agents'Last
         then
            An := An + 1;
            Agents (An) := P;
         end if;
      end loop;
      if An = 0 then
         return;
      end if;
      --  Offices due a raid, by building number.
      for G in Gang_Id loop
         Office_Of (G) := No_Id;
         if S.Gangs (G).Fbi_Raid_Week >= 0 and then S.Gangs (G).Fbi_Raid_Week <= S.Week then
            B := Headquarters (S, C, G);
            if B /= No_Id and then Arrest_Due (S, C, B) then
               Office_Of (G) := B;
            end if;
         end if;
      end loop;
      loop
         --  the lowest numbered office left
         B := No_Id;
         for G in Gang_Id loop
            if Office_Of (G) /= No_Id
              and then (B = No_Id or else C.Buildings (Office_Of (G)).Id < C.Buildings (B).Id)
            then
               B := Office_Of (G);
            end if;
         end loop;
         exit when B = No_Id;
         for G in Gang_Id loop
            if Office_Of (G) = B then
               Office_Of (G) := No_Id;
            end if;
         end loop;
         while Next <= An and then Claimed (B) < Arrest_Squad loop
            Assign (S, C, Agents (Next), B, J_Arrest);
            Next := Next + 1;
            Claimed (B) := Claimed (B) + 1;
         end loop;
      end loop;
      if Next > An then
         return;
      end if;
      for I in Integer_32 range 0 .. C.Building_Count - 1 loop
         if Claimed (I) = 0 and then Operation (S, C, I) then
            if S.Extra (I).Discovered and then S.Extra (I).Fbi_Raid_Week >= 0
              and then S.Extra (I).Fbi_Raid_Week <= S.Week
            then
               if Rn < Raid_B'Last then
                  --  insertion by raid week, then building number (stable)
                  Rn := Rn + 1;
                  declare
                     J : Integer := Rn;
                  begin
                     while J > 1
                       and then (S.Extra (Raid_B (J - 1)).Fbi_Raid_Week > S.Extra (I).Fbi_Raid_Week
                                 or else (S.Extra (Raid_B (J - 1)).Fbi_Raid_Week = S.Extra (I).Fbi_Raid_Week
                                          and then C.Buildings (Raid_B (J - 1)).Id > C.Buildings (I).Id))
                     loop
                        Raid_B (J) := Raid_B (J - 1);
                        J := J - 1;
                     end loop;
                     Raid_B (J) := I;
                  end;
               end if;
            elsif not S.Extra (I).Discovered and then S.Extra (I).Fbi_Searched_Week /= S.Week
              and then Suspicious (S, C, I) and then Class_Of (C, I) = Illegal
              and then Racket_Rule (S, C, I, Zeal_Now (S))
            then
               Range_F (S, Main, 0.0, 18.0, V);
               V := S.Gangs (S.Extra (I).Owner_Gang).Suspicion * (1.3 - Cover (S, I))
                 + Long_Float (Hood.Population.Books.Premises_Suspicion (S, I)) / 4.0 + V;
               if Sn < Search_B'Last then
                  Sn := Sn + 1;
                  declare
                     J : Integer := Sn;
                  begin
                     while J > 1
                       and then (Search_V (J - 1) < V
                                 or else (Search_V (J - 1) = V
                                          and then C.Buildings (Search_B (J - 1)).Id > C.Buildings (I).Id))
                     loop
                        Search_B (J) := Search_B (J - 1);
                        Search_V (J) := Search_V (J - 1);
                        J := J - 1;
                     end loop;
                     Search_B (J) := I;
                     Search_V (J) := V;
                  end;
               end if;
            end if;
         end if;
      end loop;
      declare
         Ri, Si : Integer := 1;
      begin
         Done := False;
         while not Done and then Next <= An loop
            if Ri <= Rn then
               Assign (S, C, Agents (Next), Raid_B (Ri), J_Raid);
               Ri := Ri + 1;
            elsif Si <= Sn then
               Assign (S, C, Agents (Next), Search_B (Si), J_Search);
               Si := Si + 1;
            else
               Done := True;
            end if;
            Next := Next + 1;
         end loop;
      end;
   end Dispatch;
   --  fbi.ts:117-171 (v0.8.0: premisesSuspicion, raised by an unlaundered pool).

   procedure Tick
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry)
   is
      B : Integer_32;
      X, Y : Long_Float;
   begin
      if S.Phase /= Week_Running then
         return;
      end if;
      if S.Minute mod 30 = 0 then
         Dispatch (S, C, Main);
      end if;
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Kind = R_Fbi and then S.People (P).Job /= J_None then
            if S.People (P).Status /= Active then
               Investigator_Lost (S, P);
               Release (S, P);
            elsif not Assignment_Valid (S, C, P) then
               Release (S, P);
            elsif Available (S, P) then
               B := S.People (P).Job_Building;
               Work_Position (S, C, B, X, Y);
               if Dist (S.People (P).X, S.People (P).Y, X, Y) > 0.75 then
                  if not S.People (P).Walking
                    or else Dist (S.People (P).DX, S.People (P).DY, X, Y) > 0.1
                  then
                     Hood.Population.Transport.Set_Destination (S, C, P, X, Y);
                  end if;
                  if Hood.Population.Transport.Step_Person (S, C, P, Traffic => True) then
                     null;  --  arrived: he works from the next minute
                  end if;
               else
                  Hood.Population.Walk.Clear_Destination (S, P);
                  S.People (P).Job_Work := Long_Float'Max (0.0, S.People (P).Job_Work - 1.0);
                  if S.People (P).Job_Work <= 0.0 then
                     case S.People (P).Job is
                        when J_Raid =>
                           Raid_Site (S, C, Main, B, P);
                           Release (S, P);
                        when J_Arrest =>
                           Raid_Headquarters (S, C, Main, B, P);
                           Release (S, P);
                        when J_Search =>
                           if Search_Site (S, C, Main, B, P) then
                              null;
                           end if;
                           S.Extra (B).Fbi_Searched_Week := S.Week;
                           Release (S, P);
                        when J_None =>
                           null;
                     end case;
                  end if;
               end if;
            end if;
         end if;
      end loop;
   end Tick;
   --  fbi.ts:200-234 (Standard rules: one search point).

   ---------------------------------------------------------------------
   --  The week's end (stage 5)
   ---------------------------------------------------------------------

   function Warrant_Role (K : Role) return Boolean is (K in R_Hood | R_Lieutenant | R_Accountant | R_Lawyer);

   procedure Serve_Warrants
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry)
   is
      Agent : Integer_32 := No_Id;
      Mates : Mate_List;
      N : Integer_32;
      Outcome : Arrest_Outcome;
      Kind : Crime_Kind;
      G : Gang_Ref;
      Acc : Boolean;
   begin
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Kind = R_Fbi and then S.People (P).Status = Active then
            Agent := P;
            exit;
         end if;
      end loop;
      if Agent = No_Id then
         return;
      end if;
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Warrant and then Warrant_Role (S.People (P).Kind)
           and then S.People (P).Status = Active and then S.People (P).Gang /= 0
         then
            G := S.People (P).Gang;
            Acc := S.People (P).Kind = R_Accountant;
            Team_Mates (S, P, Mates, N);
            Arrest_Contest (S, Main, P, Arrest_Edge (1, N), Outcome);
            if Outcome = Arrested then
               Kind := (if Acc then C_Tax_Evasion else Latest_Crime_Kind (S, P));
               Take_Into_Custody (S, C, P, G, Kind, No_Id, Agent);
               S.People (P).Warrant := False;
               if not Acc then
                  for J in 1 .. Integer (N) loop
                     Take_Into_Custody (S, C, Mates (J), G, Kind, No_Id, Agent);
                     S.People (Mates (J)).Warrant := False;
                  end loop;
               end if;
               Log (S, Line (G_Fbi_Arrested, P, G, Crime_Kind'Pos (Kind)));
               Report (S, G, Line (M_Fbi_Arrested, P, Crime_Kind'Pos (Kind)));
            else
               Log (S, Line (G_Fbi_Came, P, G, (if Outcome = Resists then 0 else 1)));
               Report (S, G, Line (M_Fbi_Came, P, (if Outcome = Resists then 0 else 1)));
            end if;
         end if;
      end loop;
   end Serve_Warrants;
   --  fbi.ts:470-489 serveAccountantWarrants (every wanted man, by number).

   procedure Crew_Of (S : Population_State; P : Integer_32; List : out Mate_List; N : out Integer_32) is
   begin
      List := [others => No_Id];
      N := 0;
      if S.People (P).Team = No_Id then
         return;
      end if;
      for Q in Integer_32 range 0 .. S.Count - 1 loop
         if Q /= P and then S.People (Q).Team = S.People (P).Team and then S.People (Q).Gang = S.People (P).Gang
           and then S.People (Q).Status /= Dead and then N < Integer_32 (List'Last)
         then
            N := N + 1;
            List (Integer (N)) := Q;
         end if;
      end loop;
   end Crew_Of;
   --  fbi.ts:649-653.

   procedure Charge_Heavy_Crimes (S : in out Population_State) is
      Sus, Rise, P, V, N, Q : Integer_32;
      G : Gang_Ref;
      List : Mate_List;
   begin
      for I in 1 .. Integer (S.Crime_Count) loop
         if S.Crimes (I).Week = S.Week and then not S.Crimes (I).Charge then
            Sus := Crime_Row_Suspicion (S.Crimes (I).Kind);
            P := S.Crimes (I).Perp;
            if Sus > Heavy_Crime_Suspicion and then P in 0 .. S.Count - 1 and then S.People (P).Gang /= 0 then
               G := S.People (P).Gang;
               V := S.Crimes (I).Victim;
               if V /= No_Id
                 and then (V = P or else (S.People (P).Team /= No_Id and then S.People (V).Team = S.People (P).Team
                                          and then S.People (V).Gang = S.People (P).Gang))
               then
                  null;
               elsif V /= No_Id and then S.People (V).Kind = R_Owner and then S.Crimes (I).Kind = C_Smash_Up then
                  null;
               else
                  Rise := (if V /= No_Id and then S.People (V).Kind in R_Police | R_Police_Chief then Sus / 2
                           elsif V /= No_Id and then S.People (V).Kind in R_Hood | R_Lieutenant then Sus / 10
                           else Sus);
                  Crew_Of (S, P, List, N);
                  for K in 0 .. Integer (N) loop
                     Q := (if K = 0 then P else List (K));
                     if Q = S.Gangs (G).Boss then
                        S.Gangs (G).Fbi_Total := Integer_32'Min (255, S.Gangs (G).Fbi_Total + Rise);
                     else
                        S.People (Q).Suspicion := Integer_32'Min (16#7FFF#, S.People (Q).Suspicion + Rise);
                     end if;
                  end loop;
               end if;
            end if;
         end if;
      end loop;
   end Charge_Heavy_Crimes;
   --  fbi.ts:626-647.

   procedure Decay (S : in out Population_State) is
   begin
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Suspicion > 0 then
            S.People (P).Suspicion := Integer_32'Max (0, S.People (P).Suspicion - S.People (P).Suspicion / 10);
         end if;
      end loop;
   end Decay;
   --  fbi.ts:655-661.

   procedure Member_Warrants (S : in out Population_State; Main : in out Hood.Random.Mulberry) is
      Start, R, Sus : Integer_32;
      G : Gang_Id;
   begin
      Int (S, Main, 0, 3, Start);
      for K in Integer_32 range 0 .. Gang_Count - 1 loop
         G := Gang_Id ((Start + K) mod Gang_Count + 1);
         if not S.Gangs (G).Eliminated then
            for P in Integer_32 range 0 .. S.Count - 1 loop
               if S.People (P).Gang = G and then P /= S.Gangs (G).Boss and then Warrant_Role (S.People (P).Kind)
                 and then S.People (P).Status in Active | Beaten | Kidnapped
               then
                  Sus := S.People (P).Suspicion;
                  if Sus > Member_Warrant_Bar then
                     Int (S, Main, 0, 63, R);
                     if Member_Warrant_Bar + R < Sus and then not S.People (P).Warrant then
                        S.People (P).Warrant := True;
                        Log (S, Line (G_Fbi_Wants, P, G));
                        Report (S, G, Line (M_Fbi_Warrant, P));
                     end if;
                  end if;
               end if;
            end loop;
         end if;
      end loop;
   end Member_Warrants;
   --  fbi.ts:663-685.

   function Opponents_Factor (S : Population_State; G : Gang_Id) return Integer_32 is
     (if S.Gangs (G).Player then 10 else 10);
   --  fbi.ts:687-691 with the default opponents (no option until later).

   procedure Weekly_Suspicion (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id) is
      Total : Integer_32 := S.Gangs (G).Fbi_Total;
      R : Books_Rec renames S.Gangs (G).Books;
      Office : constant Integer_32 := R.Income (In_Protection) + R.Income (In_Other);
      Premises : constant Integer_32 := R.Income (In_Legal) + R.Income (In_Illegal);  --  v0.8.0
      Acc : constant Integer_32 := Hood.Population.Books.Accountant_Of (S, G);
      Int_B : Integer_32 := (if Acc = No_Id then 0 else Int_Byte (Stars (S.People (Acc), Intelligence)));
      Base, Rise : Integer_32;
   begin
      Total := Total - Total / 10;
      if S.Gangs (G).Player then
         Int_B := Int_B * 2 / 3;
      end if;
      if Office < 0 then
         Rise := 0;
      else
         Base := Integer_32'Max (100, Premises * Opponents_Factor (S, G) / 10);
         --  v0.8.0: the accountant's intelligence byte (0 counts as 1)
         Rise := Trunc_Int ((Long_Float (Office / Base)
                             - (0.12 * Long_Float (if Int_B = 0 then 1 else Int_B) + 9.88)) * 2.0);
         Rise := Integer_32'Max (0, Integer_32'Min (255, Rise));
      end if;
      S.Gangs (G).Fbi_Week_Rise := Rise;
      Total := Integer_32'Min (255, Total + Rise);
      S.Gangs (G).Fbi_Total := Total;
      S.Gangs (G).Suspicion := Long_Float (Total) * 100.0 / 255.0;
      if Total <= Case_Threshold or else S.Gangs (G).Fbi_Raid_Week >= 0 or else Headquarters (S, C, G) = No_Id then
         return;
      end if;
      S.Gangs (G).Fbi_Raid_Week := S.Week + 1;
      Log (S, Line (G_Fbi_Case, G));
   end Weekly_Suspicion;
   --  fbi.ts:692-715.

   procedure Dismiss_Officer (S : in out Population_State; G : Gang_Id; O : Integer_32) is
      N : Integer_32 := 0;
   begin
      S.People (O).Employed_By := 0;
      S.People (O).Retainer := 0;
      S.People (O).Retainer_Short := False;
      for K in 1 .. Integer (S.Gangs (G).Payroll_Count) loop
         if S.Gangs (G).Payroll (K) /= O then
            N := N + 1;
            S.Gangs (G).Payroll (Integer (N)) := S.Gangs (G).Payroll (K);
         end if;
      end loop;
      for K in Integer (N) + 1 .. Integer (S.Gangs (G).Payroll_Count) loop
         S.Gangs (G).Payroll (K) := No_Id;
      end loop;
      S.Gangs (G).Payroll_Count := N;
      S.People (O).Response := No_Id;
      if S.People (O).Kind = R_Police then
         S.People (O).Kind := R_Citizen;
      end if;
      if S.People (O).SO = SO_None and then S.People (O).Order = No_Id then
         Hood.Population.Walk.Clear_Destination (S, O);
      end if;
   end Dismiss_Officer;
   --  fbi.ts:536-543.

   procedure Payroll_Crackdown (S : in out Population_State; Main : in out Hood.Random.Mulberry) is
      N, K, Len, R, L : Integer_32;
      List : Member_List;
      Names : Integer_32;
   begin
      if not S.Crackdown_Due then
         N := 0;
         for P in Integer_32 range 0 .. S.Count - 1 loop
            if (S.People (P).Employed_By /= 0 or else S.People (P).Quit_Payroll /= No_Gangs)
              and then S.People (P).Status /= Dead
            then
               N := N + 1;
            end if;
         end loop;
         if N > Crackdown_Payroll then
            S.Crackdown_Due := True;
         end if;
         return;
      end if;
      S.Crackdown_Due := False;
      for G in Gang_Id loop
         L := S.Gangs (G).Lawyer;
         if L /= No_Id and then S.People (L).Status /= Dead then
            Len := 0;
            for J in 1 .. Integer (S.Gangs (G).Payroll_Count) loop
               if S.People (S.Gangs (G).Payroll (J)).Employed_By = G then
                  Len := Len + 1;
                  List (Integer (Len)) := S.Gangs (G).Payroll (J);
               end if;
            end loop;
            K := Zeal_Now (S) * Len / 512;
            Names := 0;
            while K > 0 and then Len > 0 loop
               K := K - 1;
               Int (S, Main, 0, Len - 1, R);
               declare
                  O : constant Integer_32 := List (Integer (R) + 1);
               begin
                  List (Integer (R) + 1 .. Integer (Len) - 1) := List (Integer (R) + 2 .. Integer (Len));
                  Len := Len - 1;
                  Names := Names + 1;
                  Dismiss_Officer (S, G, O);
               end;
            end loop;
            if Names > 0 then
               Log (S, Line (G_Crackdown, G, Names));
               Report (S, G, Line (M_Crackdown, Names));
            end if;
         end if;
      end loop;
   end Payroll_Crackdown;
   --  fbi.ts:507-535.

   procedure Laundering_Draws
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry)
   is
      Z : constant Integer_32 := Zeal_Now (S);
      M, R : Integer_32;
   begin
      for G in Gang_Id loop
         if not S.Gangs (G).Eliminated then
            for B in Integer_32 range 0 .. C.Building_Count - 1 loop
               if S.Extra (B).Owner_Gang = G and then Operation (S, C, B) then
                  M := S.Extra (B).Manager;
                  if M /= No_Id and then S.People (M).Kind = R_Hood and then S.People (M).Status /= Dead
                    and then S.People (M).Gang = G
                    and then Skill_Byte (Stars (S.People (M), Business)) + Skill_Byte (Stars (S.People (M), Stealth))
                      + Skill_Byte (Stars (S.People (M), Organization)) + Raid_Manager_Bar < Z
                  then
                     Int (S, Main, 0, 9, R);
                     --  No stock is held before item 8: contrabandDraw is
                     --  roll + 0 > 10, never true; the roll is kept.
                  end if;
               end if;
            end loop;
         end if;
      end loop;
   end Laundering_Draws;
   --  fbi.ts:571-596.

   procedure Weekly
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry)
   is
      R : Integer_32;
   begin
      if S.Fbi_Zeal < 0 then
         Int (S, Main, 0, 79, R);
         S.Fbi_Zeal := 128 + R;
      end if;
      Serve_Warrants (S, C, Main);
      Charge_Heavy_Crimes (S);
      for G in Gang_Id loop
         if not S.Gangs (G).Eliminated then
            Weekly_Suspicion (S, C, G);
         end if;
      end loop;
      Decay (S);
      Member_Warrants (S, Main);
      Payroll_Crackdown (S, Main);
      Laundering_Draws (S, C, Main);
      Normalize (S, C);
   end Weekly;
   --  fbi.ts:236-297, Standard rules (no accountants before item 8).

end Hood.Population.Fbi;
