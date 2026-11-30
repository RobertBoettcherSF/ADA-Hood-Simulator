with Hood.Population.Books;
with Hood.Floats;
with Hood.Population.Kit;
with Hood.Population.Crews;
with Hood.Population.Setup;
with Hood.Population.Walk;
with Hood.Population.Transport;

package body Hood.Population.Law is

   use Hood.Floats;
   use Hood.Population.Kit;

   Cell_Metres : constant Long_Float := 54.0 / 5.0;  --  fireRoll.ts: a fifth of a block
   Beaten_Minutes : constant := 120;                 --  execution.ts BEATEN_MINUTES
   Member_Death_Fear : constant := 16;               --  attitudes.ts MEMBER_DEATH_FEAR
   Fear_Lost_Uncollected : constant := 5;            --  fitnessWeights.ts
   Bribe_Refusal_Hostility : constant := 224;        --  officials.ts
   Tour_Capacity : constant := 4;                    --  specialistJobs.ts (no staff car)
   Job_Work_Minutes : constant := 5;
   Audit_Work_Minutes : constant := 30;   --  specialistJobs.ts:18

   function Line (K : Line_Kind; A, B, C, D : Integer_32 := 0) return Line_Rec is (K, A, B, C, D);

   function Clamp (V, Lo, Hi : Long_Float) return Long_Float is (Max (Lo, Min (Hi, V)));

   procedure Set_Opinion (P : in out Person_Rec; G : Gang_Id; V : Long_Float) is
   begin
      Opinion_Shift_Channels (P, G, V - P.Opinion (G), 0, 0);
   end Set_Opinion;
   --  attitudes.ts opinionSet with no attitude channel.

   --  Work lists (package level: no stack, no elaboration code).
   Max_List : constant := 1024;
   type Id_List is array (1 .. Max_List) of Integer_32;
   type Dist_List is array (1 .. Max_List) of Long_Float;
   Civ    : Id_List;
   Civ_D  : Dist_List;
   Owners : array (1 .. Max_People) of Integer_32;
   Case_Order : array (1 .. Max_Cases) of Integer;

   ---------------------------------------------------------------------
   --  Claims and territory
   ---------------------------------------------------------------------

   function Standing (S : Population_State; C : Hood.City.City_State; B : Integer_32) return Boolean is
     (Live (C, B) and then Class_Of (C, B) /= Empty and then S.Extra (B).State /= B_Destroyed);

   function Claimant (S : Population_State; C : Hood.City.City_State; B : Integer_32; G : Gang_Id) return Boolean is
     (Standing (S, C, B) and then not S.Gangs (G).Eliminated
      and then (S.Extra (B).Owner_Gang = G or else S.Extra (B).Protect_Gang = G));
   --  territory.ts buildingClaimants.

   function Claims (S : Population_State; C : Hood.City.City_State; G : Gang_Id; Root : Integer_32) return Boolean is
   begin
      for B in Integer_32 range 0 .. C.Building_Count - 1 loop
         if Live (C, B) and then Root_Of (C, C.Buildings (B).Block) = Root and then Claimant (S, C, B, G) then
            return True;
         end if;
      end loop;
      return False;
   end Claims;

   function Present_In_Block
     (S : Population_State; C : Hood.City.City_State; Blk : Integer_32; G : Gang_Id) return Boolean is
   begin
      for B in Integer_32 range 0 .. C.Building_Count - 1 loop
         if Live (C, B) and then C.Buildings (B).Block = Blk and then Claimant (S, C, B, G) then
            return True;
         end if;
      end loop;
      return False;
   end Present_In_Block;
   --  attitudes.ts gangsPresentInBlock (asked one gang at a time, in gang order).

   function Distance_To_Territory
     (S : Population_State; C : Hood.City.City_State; G : Gang_Id; X, Y : Long_Float) return Long_Float
   is
      Best : Long_Float := Long_Float'Last;
      R : Integer_32;
      RX, RY, RW, RH, DX, DY : Long_Float;
   begin
      for B in Integer_32 range 0 .. C.Building_Count - 1 loop
         if Live (C, B) and then Claimant (S, C, B, G) then
            R := Root_Of (C, C.Buildings (B).Block);
            RX := Long_Float (Block_Rect_X (C.Blocks (R)));
            RY := Long_Float (Block_Rect_Y (C.Blocks (R)));
            RW := Long_Float (Block_Rect_W (C.Blocks (R)));
            RH := Long_Float (Block_Rect_H (C.Blocks (R)));
            DX := Max (Max (RX - X, 0.0), X - RX - RW);
            DY := Max (Max (RY - Y, 0.0), Y - RY - RH);
            Best := Min (Best, Hypot (DX, DY));
         end if;
      end loop;
      return (if Best = Long_Float'Last then 9_999.0 else Best);
   end Distance_To_Territory;

   ---------------------------------------------------------------------
   --  aiStance.ts provoke
   ---------------------------------------------------------------------

   procedure Provoke (S : in out Population_State; Wronged : Gang_Ref; By : Gang_Ref; Amount : Integer_32) is
      Cur : Integer_32;
   begin
      if Amount = 0 or else Wronged = 0 or else By = 0 or else Wronged = By then
         return;
      end if;
      if S.Gangs (Wronged).Player or else S.Gangs (Wronged).Eliminated then
         return;
      end if;
      if S.Gangs (Wronged).Profile >= 0 then
         Cur := S.Gangs (Wronged).Ai_Hostility (By);
         if Cur < 0 then
            Cur := 122;
            if S.Gangs (By).Player then
               Cur := 122 + Trunc_Int (Long_Float (Rival_Profile (S.Gangs (Wronged).Profile) (4) + 126) / 126.0) * 33;
            end if;
         end if;
         S.Gangs (Wronged).Ai_Hostility (By) :=
           Integer_32'Max (106, Integer_32'Max (0, Integer_32'Min (255, Cur + Amount)));
      elsif Amount >= 33 then
         S.Gangs (Wronged).Offered (By) := War;
      elsif S.Gangs (Wronged).Offered (By) < Aggression then
         S.Gangs (Wronged).Offered (By) := Aggression;
      end if;
   end Provoke;

   ---------------------------------------------------------------------
   --  Crimes (events.ts recordCrime)
   ---------------------------------------------------------------------

   function Land_Loss (K : Crime_Kind) return Long_Float is
     (case K is
         when C_Torch | C_Kidnap | C_Raid => 16.0 * 100.0 / 255.0,
         when C_Bomb | C_Kill | C_Street_Kill => 32.0 * 100.0 / 255.0,
         when others => 0.0);

   procedure Push_Crime (S : in out Population_State; R : Crime_Rec) is
   begin
      if S.Crime_Count = Max_Crimes then
         S.Crimes (1 .. Max_Crimes - 1) := S.Crimes (2 .. Max_Crimes);
         S.Crime_Count := Max_Crimes - 1;
      end if;
      S.Crime_Count := S.Crime_Count + 1;
      S.Crimes (Integer (S.Crime_Count)) := R;
   end Push_Crime;

   procedure Drop_Crime (S : in out Population_State; I : Integer) is
   begin
      S.Crimes (I .. Integer (S.Crime_Count) - 1) := S.Crimes (I + 1 .. Integer (S.Crime_Count));
      S.Crime_Count := S.Crime_Count - 1;
   end Drop_Crime;

   procedure Record_Crime
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry;
      G : Gang_Id; Perp : Integer_32; Kind : Crime_Kind; X, Y : Long_Float;
      Building : Integer_32 := No_Id; Victim : Integer_32 := No_Id;
      Is_Public : Boolean := False; Severity : Integer_32 := -1)
   is
      pragma Unreferenced (Is_Public);
      Sev : constant Integer_32 := (if Severity >= 0 then Severity else Crime_Severity (Kind));
      Stealth_S : constant Long_Float := (if Perp /= No_Id then Stars (S.People (Perp), Stealth) else 2.5);
      Suppressed : constant Boolean :=
        Victim /= No_Id and then S.People (Victim).Kind = R_Owner
        and then Kind in C_Extort | C_Intimidate | C_Assault | C_Smash_Up;
      Radius : constant Long_Float := (if Building /= No_Id then 3.0 else 5.0) * Cell_Metres;
      R2 : constant Long_Float := Radius * Radius;
      Wit : Witness_List := [others => No_Id];
      Wn : Integer_32 := 0;
      Total : Integer_32 := 0;
      Cn : Integer := 0;
      Bought_Near : Boolean := False;
      Bought : Boolean;
      Ok : Boolean;
      Blk, Idx, Shed : Integer_32;
      Risk, D2 : Long_Float;
      Wronged : Gang_Ref := 0;
      Amount : Integer_32;
      Reported : Boolean;

      procedure Add_Witness (P : Integer_32) is
      begin
         Total := Total + 1;
         if Wn < Max_Witnesses then
            Wn := Wn + 1;
            Wit (Integer (Wn)) := P;
         end if;
      end Add_Witness;
   begin
      --  Violent crime and robbery depress the block's land value.
      if Land_Loss (Kind) > 0.0 then
         Blk := (if Building /= No_Id then C.Buildings (Building).Block else Block_At_Pos (C, X, Y));
         if Blk /= No_Id then
            S.Land (Blk) := Max (5.0, S.Land (Blk) - Land_Loss (Kind));
         end if;
      end if;
      if not Suppressed then
         for P in Integer_32 range 0 .. S.Count - 1 loop
            if S.People (P).Status not in Dead | Jailed and then P /= Perp
              and then S.People (P).Kind in R_Citizen | R_Owner | R_Police | R_Clergy | R_Reporter
            then
               D2 := (S.People (P).X - X) ** 2 + (S.People (P).Y - Y) ** 2;
               if D2 <= R2 then
                  if S.People (P).Kind = R_Police then
                     Bought := On_Payroll (S.People (P), G) or else S.People (P).Bribed_By = G;
                     Bought_Near := Bought_Near or else Bought;
                     if not (Bought and then Sev < 9) then
                        Chance_F (S, Main, Max (0.02, 0.85 * (1.0 - (Stealth_S - 0.5) * 0.12)), Ok);
                        if Ok then
                           Add_Witness (P);
                        end if;
                     end if;
                  elsif S.People (P).Kind = R_Citizen
                    and then Hostility_Of (S.People (P), G) - Fear_Of (S.People (P), G) > 64
                    and then Cn < Civ'Last
                  then
                     --  nearest first (stable)
                     Cn := Cn + 1;
                     declare
                        J : Integer := Cn;
                     begin
                        while J > 1 and then Civ_D (J - 1) > D2 loop
                           Civ (J) := Civ (J - 1);
                           Civ_D (J) := Civ_D (J - 1);
                           J := J - 1;
                        end loop;
                        Civ (J) := P;
                        Civ_D (J) := D2;
                     end;
                  end if;
               end if;
            end if;
         end loop;
         --  Nearest six, then stealth sheds n * stealth / 64, then at most four.
         Cn := Integer'Min (Cn, 6);
         Shed := Integer_32 (Cn) * Skill_Byte (Stealth_S) / 64;
         while Cn > 0 and then (Shed > 0 or else Cn > 4) loop
            Int (S, Main, 0, Integer_32 (Cn) - 1, Idx);
            Civ (Integer (Idx) + 1 .. Cn - 1) := Civ (Integer (Idx) + 2 .. Cn);
            Cn := Cn - 1;
            if Shed > 0 then
               Shed := Shed - 1;
            end if;
         end loop;
         for K in 1 .. Cn loop
            Add_Witness (Civ (K));
         end loop;
      end if;

      Reported := Total > 0;
      Risk := Min (0.92, 0.05 + Long_Float (Total) * 0.09 + Long_Float (Sev) * 0.035);
      if Bought_Near and then Sev < 9 then
         Risk := Risk * 0.25;
      end if;
      Risk := Risk * (1.0 - Min (0.5, (Stealth_S - 0.5) * 0.09));

      Push_Crime
        (S, (Id => S.Crime_Seq, Week => S.Week, Gang => G, Perp => Perp, Kind => Kind,
             Building => Building, Victim => Victim, Witness_Count => Wn, Witnesses => Wit,
             Risk => Max (0.0, Risk), Reported => Reported, Charge => False,
             Order => (if Perp /= No_Id then S.People (Perp).Order else No_Id)));
      S.Crime_Seq := S.Crime_Seq + 1;

      if Victim /= No_Id and then S.People (Victim).Gang /= 0 then
         Wronged := S.People (Victim).Gang;
      elsif Building /= No_Id and then S.Extra (Building).Owner_Gang /= 0 then
         Wronged := S.Extra (Building).Owner_Gang;
      elsif Building /= No_Id then
         Wronged := S.Extra (Building).Protect_Gang;
      end if;
      if Victim /= No_Id and then S.People (Victim).Status = Dead then
         Amount := Hostility_Kill;
      else
         Amount :=
           (case Kind is
               when C_Intimidate | C_Extort => Hostility_Threaten,
               when C_Raid => Hostility_Burgle,
               when C_Kidnap => Hostility_Abduct,
               when C_Smash_Up => Hostility_Sabotage,
               when C_Torch | C_Bomb => Hostility_Bomb,
               when C_Assault | C_Street_Assault | C_Kill | C_Street_Kill | C_Shootout => Hostility_Attacked,
               when others => 0);
      end if;
      Provoke (S, Wronged, G, Amount);

      Blk := Block_At_Pos (C, X, Y);
      if Blk /= No_Id then
         S.Heat (Blk) := Min (100.0, S.Heat (Blk) + Long_Float (Sev) * 1.6);
      end if;
      if Suppressed then
         return;
      end if;
      if Perp /= No_Id then
         S.People (Perp).Wanted :=
           Min (100.0, S.People (Perp).Wanted + Long_Float (Sev) * (if Reported then 1.6 else 0.4));
      end if;
      S.Gangs (G).Evidence :=
        Min (100.0, S.Gangs (G).Evidence + Long_Float (Sev) * 0.16 * (if Reported then 1.0 else 0.3));
   end Record_Crime;
   --  events.ts:117-230, Standard rules: only hostile civilians and the
   --  police witness; each one counts in full. At most eight are kept
   --  (Max_Witnesses, proposed); the risk counts them all.

   ---------------------------------------------------------------------
   --  Crews
   ---------------------------------------------------------------------

   procedure Lieutenant_Pay (S : in out Population_State; G : Gang_Id; P : Integer_32) is
      Quote : constant Integer_32 := Wage_Quote (S.People (P), G);
   begin
      if Quote > S.People (P).Demand + 20 then
         S.People (P).Demand := Quote;
      end if;
      S.People (P).Pay := S.People (P).Demand;
   end Lieutenant_Pay;
   --  execution.ts setLieutenantPay (Standard rules).

   function Org_Int (S : Population_State; P : Integer_32) return Integer_32 is
     (Integer_32 (S.People (P).Skills (Organization)) + Integer_32 (S.People (P).Skills (Intelligence)));

   procedure Replace_Lieutenant (S : in out Population_State; C : Hood.City.City_State; Slot : Integer_32) is
      pragma Unreferenced (C);
      G     : constant Gang_Ref := S.Crews (Slot).Gang;
      Lt    : constant Integer_32 := S.Crews (Slot).Lieutenant;
      Stand : Integer_32 := No_Id;
      M     : Integer_32;
      In_Crew : Boolean := False;
   begin
      if G = 0 then
         return;
      end if;
      for K in 1 .. Integer (S.Crews (Slot).Count) loop
         M := S.Crews (Slot).Members (K);
         if M /= No_Id and then S.People (M).Status = Active
           and then (Stand = No_Id or else Org_Int (S, M) > Org_Int (S, Stand))
         then
            Stand := M;
         end if;
      end loop;
      if Stand = No_Id then
         if Lt = No_Id or else S.People (Lt).Status = Dead then
            Hood.Population.Crews.Disband (S, Slot, False);
         end if;
         return;
      end if;
      Hood.Population.Crews.Remove_Member (S, Slot, Stand);
      if Lt /= No_Id and then S.People (Lt).Status /= Dead then
         S.People (Lt).Kind := R_Hood;
         for K in 1 .. Integer (S.Crews (Slot).Count) loop
            In_Crew := In_Crew or else S.Crews (Slot).Members (K) = Lt;
         end loop;
         if not In_Crew then
            Hood.Population.Crews.Add_Member (S, Slot, Lt);
         end if;
      end if;
      S.People (Stand).Kind := R_Lieutenant;
      S.People (Stand).Team := S.Crews (Slot).Id;
      Lieutenant_Pay (S, G, Stand);
      S.Crews (Slot).Lieutenant := Stand;
      S.Crews (Slot).Name_First := Integer_32 (S.People (Stand).First);
      Log (S, Line (G_Took_Over, Stand, G));
   end Replace_Lieutenant;
   --  execution.ts:2226-2253.

   procedure Promote_To_Lieutenant
     (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id; P : Integer_32)
   is
      Slot : Integer_32;
      B : constant Integer_32 := S.People (P).Building;
   begin
      Hood.Population.Crews.New_Crew (S, G, P, Slot);
      if Slot = No_Id then
         return;
      end if;
      if B /= No_Id and then Live (C, B) and then S.Extra (B).Owner_Gang = G
        and then (S.Extra (B).Is_HQ or else C.Buildings (B).Kind_Of = T_Office)
      then
         S.People (P).Building := No_Id;
      end if;
      Lieutenant_Pay (S, G, P);
   end Promote_To_Lieutenant;
   --  execution.ts:2305-2332.

   ---------------------------------------------------------------------
   --  Deaths and beatings
   ---------------------------------------------------------------------

   procedure Note_Member_Loss (S : in out Population_State; G : Gang_Ref; Victim : Integer_32) is
      pragma Unreferenced (S, G, Victim);
   begin
      null;  --  memberLosses.ts keeps a session list for reports only.
   end Note_Member_Loss;

   procedure Drop_From (L : in out Member_List; N : in out Integer_32; P : Integer_32) is
      K : Integer_32 := 0;
   begin
      for J in 1 .. Integer (N) loop
         if L (J) /= P then
            K := K + 1;
            L (Integer (K)) := L (J);
         end if;
      end loop;
      for J in Integer (K) + 1 .. Integer (N) loop
         L (J) := No_Id;
      end loop;
      N := K;
   end Drop_From;

   procedure Kill_Person
     (S : in out Population_State; C : Hood.City.City_State; P : Integer_32;
      Cause : Death_Cause; By : Gang_Ref := 0)
   is
      G : constant Gang_Ref := S.People (P).Gang;
   begin
      Hood.Population.Transport.Alight (S, C, P);
      if S.People (P).Status = Dead then
         return;
      end if;
      Note_Member_Loss (S, G, P);
      Effect (S, E_Death, No_Id, P, S.People (P).X, S.People (P).Y);
      S.People (P).Status := Dead;
      S.People (P).HP := 0.0;
      Hood.Population.Walk.Clear_Destination (S, P);
      S.People (P).Order := No_Id;
      S.People (P).SO := SO_None;
      S.People (P).Died_Week := S.Week;
      if G /= 0 then
         for Q in Integer_32 range 0 .. S.Count - 1 loop
            if S.People (Q).Gang = G and then Q /= P and then S.People (Q).Status /= Dead then
               Shift_Attitude (S.People (Q), G, 0, Member_Death_Fear);
            end if;
         end loop;
      end if;
      for Gg in Gang_Id loop
         declare
            Gr : Gang_Rec renames S.Gangs (Gg);
            Kn : Integer_32 := 0;
         begin
            if Hood.Population.Crews.In_Pool (S, Gg, P) then
               Hood.Population.Crews.Leave_Pool (S, Gg, P);
            end if;
            Drop_From (Gr.Prisoners, Gr.Prisoner_Count, P);
            Drop_From (Gr.Payroll, Gr.Payroll_Count, P);
            for J in 1 .. Integer (Gr.Known_Men_Count) loop
               if Gr.Known_Men (J) /= P then
                  Kn := Kn + 1;
                  Gr.Known_Men (Integer (Kn)) := Gr.Known_Men (J);
               end if;
            end loop;
            for J in Integer (Kn) + 1 .. Integer (Gr.Known_Men_Count) loop
               Gr.Known_Men (J) := No_Id;
            end loop;
            Gr.Known_Men_Count := Kn;
            if Gr.Lawyer = P then
               Gr.Lawyer := No_Id;
            end if;
         end;
      end loop;
      for Slot in S.Crews'Range loop
         if S.Crews (Slot).Gang /= 0 then
            Hood.Population.Crews.Remove_Member (S, Slot, P);
         end if;
      end loop;
      for Slot in S.Crews'Range loop
         if S.Crews (Slot).Gang /= 0 and then S.Crews (Slot).Lieutenant = P then
            Replace_Lieutenant (S, C, Slot);
         end if;
      end loop;
      S.People (P).Team := No_Id;
      S.People (P).Captured_By := 0;
      for B in Integer_32 range 0 .. C.Building_Count - 1 loop
         if S.Extra (B).Manager = P then
            S.Extra (B).Manager := No_Id;
         end if;
         if S.Extra (B).Owner_Person = P then
            S.Extra (B).Owner_Person := No_Id;
         end if;
      end loop;
      if G /= 0 and then S.Gangs (G).Manager = P then
         S.Gangs (G).Manager := No_Id;
      end if;
      S.People (P).Building := No_Id;
      Log (S, Line (G_Died, P, Death_Cause'Pos (Cause), By));
   end Kill_Person;
   --  execution.ts:2134-2194 (no elections until later).

   procedure Knock_Down (S : in out Population_State; P : Integer_32) is
   begin
      S.People (P).Status := Beaten;
      S.Beaten_This_Week := S.Beaten_This_Week + 1;
      S.People (P).Order := No_Id;
      S.People (P).SO := SO_None;
      Hood.Population.Walk.Clear_Destination (S, P);
      S.People (P).Beaten_Until := Abs_Minute (S) + Beaten_Minutes;
   end Knock_Down;
   --  execution.ts:2200-2206.

   procedure Recover_Beaten (S : in out Population_State) is
      Now : constant Integer_32 := Abs_Minute (S);
   begin
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Status = Beaten and then S.People (P).Beaten_Until >= 0
           and then S.People (P).Beaten_Until <= Now
         then
            S.People (P).Status := Active;
            S.People (P).Beaten_Until := -1;
         end if;
      end loop;
   end Recover_Beaten;
   --  street.ts:29-31.

   procedure Local_Opinion
     (S : in out Population_State; X, Y, Radius : Long_Float; G : Gang_Id; Delta_V : Long_Float) is
   begin
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Kind in R_Citizen | R_Owner | R_Clergy
           and then (S.People (P).X - X) ** 2 + (S.People (P).Y - Y) ** 2 <= Radius * Radius
         then
            Set_Opinion (S.People (P), G, Clamp (S.People (P).Opinion (G) + Delta_V, -100.0, 100.0));
         end if;
      end loop;
   end Local_Opinion;
   --  events.ts shiftLocalOpinion (no attitude channel in Standard rules).

   procedure Squeal_If_Above_200
     (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id; Owner, B : Integer_32)
   is
      Influence : Boolean;
      Level : Integer_32;
   begin
      if Owner = No_Id or else S.People (Owner).Status = Dead then
         return;
      end if;
      Influence := Claims (S, C, G, Root_Of (C, C.Buildings (B).Block));
      Level := Integer_32'Max (0, Integer_32'Min (255,
                 Hostility_Of (S.People (Owner), G) + 125 + (if Influence then 0 else 20)
                 - Fear_Of (S.People (Owner), G)));
      if Level <= 200 then
         return;
      end if;
      S.Gangs (G).Evidence := Min (100.0, S.Gangs (G).Evidence + 5.0);
      Report (S, G, Line (M_Squealed_Hoods, Owner));
   end Squeal_If_Above_200;
   --  attitudes.ts ownerSquealLevel.

   ---------------------------------------------------------------------
   --  attitudes.ts blastFear
   ---------------------------------------------------------------------

   procedure Blast
     (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id;
      Centre : Integer_32; V : Integer_32; Radius : Integer_32; Damage : Integer_32)
   is
      function Part (K : Integer_32) return Integer_32 is (K * Damage / 100);
      F : constant Integer_32 := Damage * 10 / 100 + 100;
      Mayor : constant Integer_32 := Living_Role (S, R_Mayor);
      Chief0 : constant Integer_32 := Police_Chief (S);
      Chief : constant Integer_32 :=
        (if Chief0 /= No_Id and then S.People (Chief0).Status /= Dead then Chief0 else No_Id);
      Head  : constant Integer_32 := Living_Role (S, R_Fbi_Head);
      K_V   : constant Role := S.People (V).Kind;

      procedure Toward (P : Integer_32; K : Integer_32; To : Gang_Id := G) is
      begin
         if P /= No_Id and then S.People (P).Status /= Dead then
            Shift_Attitude (S.People (P), To, Part (K), 0);
         end if;
      end Toward;
      procedure Everyone (R : Role; K : Integer_32; Not_Victim : Boolean := False) is
      begin
         for P in Integer_32 range 0 .. S.Count - 1 loop
            if S.People (P).Kind = R and then S.People (P).Status /= Dead
              and then not (Not_Victim and then P = V)
            then
               Shift_Attitude (S.People (P), G, Part (K), 0);
            end if;
         end loop;
      end Everyone;
      procedure Scale_Fear (K : Integer_32) is
      begin
         Set_Fear (S.People (V), G, Fear_Of (S.People (V), G) * K / 100);
      end Scale_Fear;
      procedure Scale_Hostility (K : Integer_32) is
      begin
         Set_Hostility (S.People (V), G, (Hostility_Of (S.People (V), G) * K / 100) mod 256);
      end Scale_Hostility;
      procedure Strike_Or_Scale is
         Best : Integer := 0;
      begin
         for K in S.Cases'Range loop
            if S.Cases (K).Used and then (Best = 0 or else S.Cases (K).Id < S.Cases (Best).Id)
              and then (for some J in 1 .. Integer (S.Cases (K).Witness_Count) => S.Cases (K).Witnesses (J) = V)
            then
               Best := K;
            end if;
         end loop;
         if Best /= 0 then
            declare
               Cs : Case_Rec renames S.Cases (Best);
               N : Integer_32 := 0;
            begin
               for J in 1 .. Integer (Cs.Witness_Count) loop
                  if Cs.Witnesses (J) /= V then
                     N := N + 1;
                     Cs.Witnesses (Integer (N)) := Cs.Witnesses (J);
                  end if;
               end loop;
               for J in Integer (N) + 1 .. Integer (Cs.Witness_Count) loop
                  Cs.Witnesses (J) := No_Id;
               end loop;
               Cs.Witness_Count := N;
               Cs.Strength := Cs.Strength - Trunc (Cs.Strength / 5.0);
            end;
            Shift_Attitude (S.People (V), G, 0, Part (32));
         else
            Scale_Fear (F);
         end if;
      end Strike_Or_Scale;

      CB : Hood.City.Block_Rec;
      Blk : Integer_32;
      O : Integer_32;
      Theirs : Boolean;
   begin
      case K_V is
         when R_Owner => Shift_Attitude (S.People (V), G, 0, Part (48));
         when R_Citizen | R_Snitch => Strike_Or_Scale;
         when R_Police | R_Firefighter | R_Judge | R_Da | R_Reporter | R_Mayor | R_Police_Chief | R_Clergy =>
            Scale_Fear (F);
         when R_Fbi | R_Fbi_Head => Scale_Hostility (Damage * 20 / 100 + 100);
         when R_Accountant | R_Lawyer =>
            if S.People (V).Gang = 0 then
               Scale_Fear (F);
            else
               Scale_Hostility (F);
            end if;
         when R_Hood | R_Boss | R_Lieutenant => Scale_Hostility (F);
      end case;
      case K_V is
         when R_Police | R_Firefighter =>
            Toward (Mayor, 8);
            Toward (Chief, 16);
            Everyone (R_Police, 8);
            return;
         when R_Fbi =>
            Toward (Mayor, 8);
            Toward (Head, 16);
            Everyone (R_Fbi, 8);
            return;
         when R_Judge =>
            Toward (Mayor, 16);
            Toward (Chief, 16);
            Toward (Head, 16);
            Everyone (R_Judge, 32, Not_Victim => True);
            Everyone (R_Da, 16);
            return;
         when R_Da =>
            Toward (Mayor, 16);
            Toward (Chief, 16);
            Toward (Head, 16);
            Everyone (R_Judge, 16);
            Everyone (R_Da, 32, Not_Victim => True);
            return;
         when R_Reporter =>
            Toward (Mayor, 64);
            Toward (Chief, 64);
            Toward (Head, 32);
            Everyone (R_Judge, 32);
            Everyone (R_Da, 32);
            Everyone (R_Reporter, 64, Not_Victim => True);
            Everyone (R_Clergy, 16);
            return;
         when R_Clergy =>
            Everyone (R_Clergy, 64, Not_Victim => True);
            return;
         when R_Mayor =>
            Toward (Chief, 64);
            Everyone (R_Police, 8);
            Toward (Head, 64);
            Everyone (R_Fbi, 8);
            Everyone (R_Judge, 32);
            Everyone (R_Da, 32);
            return;
         when R_Police_Chief =>
            Toward (Mayor, 64);
            Toward (Head, 64);
            Everyone (R_Police, 8);
            Everyone (R_Judge, 16);
            Everyone (R_Da, 16);
            return;
         when R_Fbi_Head =>
            Toward (Mayor, 64);
            Toward (Head, 64);
            Everyone (R_Fbi, 8);
            Everyone (R_Judge, 16);
            Everyone (R_Da, 16);
            return;
         when others =>
            null;
      end case;
      if Centre = No_Id then
         return;
      end if;
      CB := C.Blocks (Centre);
      for Gg in Gang_Id loop
         if Present_In_Block (S, C, Centre, Gg) then
            Toward (Mayor, 4, Gg);
            Toward (Chief, 4, Gg);
         end if;
      end loop;
      for B in Integer_32 range 0 .. C.Building_Count - 1 loop
         if Live (C, B) then
            Blk := C.Buildings (B).Block;
            O := S.Extra (B).Owner_Person;
            if O /= No_Id and then S.People (O).Kind = R_Owner and then S.People (O).Status /= Dead
              and then Class_Of (C, B) /= Empty
              and then Integer_32'Max (abs (C.Blocks (Blk).GX - CB.GX), abs (C.Blocks (Blk).GY - CB.GY)) <= Radius
            then
               Theirs := S.Extra (B).Protect_Gang = G or else S.Extra (B).Owner_Gang = G;
               Shift_Attitude (S.People (O), G, 0, Part (if Theirs then 48 else 8));
               for Gg in Gang_Id loop
                  if Present_In_Block (S, C, Blk, Gg) then
                     Shift_Attitude (S.People (O), Gg, Part (8), 0);
                  end if;
               end loop;
            end if;
         end if;
      end loop;
   end Blast;
   --  attitudes.ts:292-394 (0x4DE430). The judges and attorneys are every
   --  living one (the city's lists hold the living).

   procedure Blast_Fear
     (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id; B : Integer_32; Damage : Integer_32)
   is
      V : constant Integer_32 :=
        (if S.Extra (B).Owner_Person /= No_Id then S.Extra (B).Owner_Person else S.Extra (B).Manager);
      Lot : constant Integer_32 := C.Buildings (B).Lot;
   begin
      if V = No_Id then
         return;
      end if;
      Blast (S, C, G, C.Buildings (B).Block, V,
             (if Lot /= No_Id and then C.Lots (Lot).Index = 4 then 2 else 5), Damage);
   end Blast_Fear;
   --  blastRadius: 2 at a block's centre lot (world.ts CENTRE_LOT 4), else 5.

   procedure Blast_At_Victim
     (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id; Victim : Integer_32; Damage : Integer_32)
   is
   begin
      Blast (S, C, G, Block_At_Pos (C, S.People (Victim).X, S.People (Victim).Y), Victim, 5, Damage);
   end Blast_At_Victim;
   --  execution.ts:1250-1253.

   procedure Bureau_Violence (S : in out Population_State; G : Gang_Id; Victim : Integer_32) is
   begin
      if S.People (Victim).Kind not in R_Fbi | R_Fbi_Head then
         return;
      end if;
      S.Gangs (G).Suspicion := Min (100.0, S.Gangs (G).Suspicion + 5.0);
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if (S.People (P).Kind = R_Fbi_Head and then S.People (P).Status /= Dead)
           or else (S.People (P).Kind = R_Fbi and then S.People (P).Status = Active)
         then
            Set_Opinion (S.People (P), G, Clamp (S.People (P).Opinion (G) - 10.0, -100.0, 100.0));
         end if;
      end loop;
   end Bureau_Violence;
   --  bureauViolence.ts.

   procedure Forget_Witness (S : in out Population_State; G : Gang_Id; P : Integer_32) is
   begin
      for K in S.Cases'Range loop
         if S.Cases (K).Used and then S.Cases (K).Gang = G then
            declare
               Cs : Case_Rec renames S.Cases (K);
               N : Integer_32 := 0;
               Hit : Boolean := False;
            begin
               for J in 1 .. Integer (Cs.Witness_Count) loop
                  if Cs.Witnesses (J) /= P or else Hit then
                     N := N + 1;
                     Cs.Witnesses (Integer (N)) := Cs.Witnesses (J);
                  else
                     Hit := True;
                  end if;
               end loop;
               for J in Integer (N) + 1 .. Integer (Cs.Witness_Count) loop
                  Cs.Witnesses (J) := No_Id;
               end loop;
               Cs.Witness_Count := N;
            end;
         end if;
      end loop;
   end Forget_Witness;
   --  execution.ts:1690-1693.

   ---------------------------------------------------------------------
   --  Officials (officials.ts)
   ---------------------------------------------------------------------

   function Police_Chief (S : Population_State) return Integer_32 is
   begin
      for P in reverse Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Kind = R_Police_Chief then
            return P;
         end if;
      end loop;
      return No_Id;
   end Police_Chief;

   function Bribable (P : Person_Rec) return Boolean is
     (P.Status = Active and then P.Kind in R_Mayor | R_Police_Chief | R_Judge | R_Da | R_Police);

   function Sits_On_Case (S : Population_State; P : Integer_32; G : Gang_Id) return Boolean is
   begin
      for K in S.Cases'Range loop
         if S.Cases (K).Used and then S.Cases (K).Gang = G
           and then S.Cases (K).Status in Awaiting | On_Trial_Now
           and then (S.Cases (K).Judge = P or else S.Cases (K).Da = P)
         then
            return True;
         end if;
      end loop;
      return False;
   end Sits_On_Case;

   function Bribe_Price (S : Population_State; P : Integer_32; G : Gang_Id) return Integer_32 is
      R : constant Role := S.People (P).Kind;
      Share : constant Long_Float :=
        Clamp (Long_Float (Effective_Hostility (S.People (P), G)) / 255.0, 0.0, 1.0);
      On_Case : constant Boolean := R in R_Judge | R_Da and then Sits_On_Case (S, P, G);
      Base, Mult : Long_Float;
   begin
      case R is
         when R_Mayor | R_Police_Chief =>
            Base := 10_000.0;
            Mult := 10_000.0;
         when R_Judge =>
            Base := (if On_Case then 10_000.0 else 4_000.0);
            Mult := (if On_Case then 20_000.0 else 8_000.0);
         when R_Da =>
            Base := (if On_Case then 5_000.0 else 2_000.0);
            Mult := (if On_Case then 3_000.0 else 2_000.0);
         when others =>
            Base := 500.0;
            Mult := 500.0;
      end case;
      return Floor_Int ((Base + Mult * Share) / 50.0 + 0.5) * 50;
   end Bribe_Price;
   --  officials.ts:36-42.

   function Retainer_Quote (S : Population_State; P : Integer_32; G : Gang_Id) return Integer_32 is
     (Effective_Hostility (S.People (P), G) / 2 + 50);
   --  1.2.91 wages: the retainer quote.

   procedure Free_Defendant (S : in out Population_State; P : Integer_32) is
   begin
      S.People (P).Status := Active;
      S.People (P).Wanted := Max (0.0, S.People (P).Wanted - 30.0);
   end Free_Defendant;

   procedure Cases_By_Id (S : Population_State; N : out Integer) is
   begin
      N := 0;
      for K in S.Cases'Range loop
         if S.Cases (K).Used then
            N := N + 1;
            declare
               J : Integer := N;
            begin
               while J > 1 and then S.Cases (Case_Order (J - 1)).Id > S.Cases (K).Id loop
                  Case_Order (J) := Case_Order (J - 1);
                  J := J - 1;
               end loop;
               Case_Order (J) := K;
            end;
         end if;
      end loop;
   end Cases_By_Id;
   --  Object.values(w.cases): by case number.

   procedure Complete_Bribe
     (S : in out Population_State; G : Gang_Id; P : Integer_32; Paid : Integer_32; Ok : out Boolean)
   is
      N : Integer;
      D : Integer_32;
   begin
      Ok := False;
      if not Bribable (S.People (P)) or else S.Gangs (G).Cash < Paid then
         return;
      end if;
      if Effective_Hostility (S.People (P), G) > Bribe_Refusal_Hostility then
         Shift_Attitude (S.People (P), G, 8, 0);
         Report (S, G, Line (M_Bribe_Refused, P));
         return;
      end if;
      Hood.Population.Books.Pay (S, G, Co_Purchases, Paid);  --  officials.ts:66
      S.Gangs (G).Bribes := S.Gangs (G).Bribes + Paid;
      S.People (P).Bribed_By := G;
      Set_Opinion (S.People (P), G, Min (100.0, S.People (P).Opinion (G) + 34.0));
      Cases_By_Id (S, N);
      for J in 1 .. N loop
         declare
            Cs : Case_Rec renames S.Cases (Case_Order (J));
         begin
            if Cs.Gang = G and then Cs.Status in Awaiting | On_Trial_Now then
               if Cs.Judge = P then
                  Cs.Judge_Bribed := True;
                  Cs.Status := Dismissed;
                  D := Cs.Defendant;
                  if D /= No_Id and then S.People (D).Status in Arrested | On_Trial then
                     S.People (D).Status := Active;
                     S.People (D).Jail_Weeks := 0;
                     S.People (D).Wanted := Max (0.0, S.People (D).Wanted - 30.0);
                     Hood.Population.Walk.Clear_Destination (S, D);
                  end if;
                  if S.Gangs (G).Player then
                     Log (S, Line (G_Dismissed, D));
                  end if;
                  Report (S, G, Line (M_Case_Dismissed, D));
               end if;
               if Cs.Da = P then
                  if not Cs.Knows_Witnesses then
                     Cs.Knows_Witnesses := True;
                  else
                     Cs.Knows_Jurors := True;
                  end if;
               end if;
            end if;
         end;
      end loop;
      Report (S, G, Line (M_Bribe_Taken, P, Paid));
      Ok := True;
   end Complete_Bribe;
   --  officials.ts completeOfficialBribe.

   procedure Complete_Employment (S : in out Population_State; G : Gang_Id; P : Integer_32; Ok : out Boolean) is
      Fee : Integer_32;
   begin
      Ok := False;
      if S.People (P).Kind /= R_Police or else S.People (P).Status /= Active then
         return;
      end if;
      if S.People (P).Employed_By = G then
         Ok := True;
         return;
      end if;
      if S.People (P).Employed_By /= 0 or else S.People (P).Quit_Payroll (G) then
         Report (S, G, Line (M_Employ_Refused, P));
         return;
      end if;
      Fee := Retainer_Quote (S, P, G);
      S.People (P).Employed_By := G;
      S.People (P).Retainer := Fee;
      Shift_Attitude (S.People (P), G, -(Hostility_Of (S.People (P), G) / 2), 0);
      Set_Opinion (S.People (P), G, Min (100.0, S.People (P).Opinion (G) + 30.0));
      if not (for some J in 1 .. Integer (S.Gangs (G).Payroll_Count) => S.Gangs (G).Payroll (J) = P)
        and then S.Gangs (G).Payroll_Count < Max_Pool
      then
         S.Gangs (G).Payroll_Count := S.Gangs (G).Payroll_Count + 1;
         S.Gangs (G).Payroll (Integer (S.Gangs (G).Payroll_Count)) := P;
      end if;
      Log (S, Line (G_Employed, P, G));
      Report (S, G, Line (M_Employed, P, Fee));
      Ok := True;
   end Complete_Employment;
   --  officials.ts completePoliceEmployment (Standard rules).

   procedure Let_Go (S : in out Population_State; G : Gang_Id; O : Integer_32) is
   begin
      S.People (O).Employed_By := 0;
      S.People (O).Retainer := 0;
      S.People (O).Retainer_Short := False;
      Drop_From (S.Gangs (G).Payroll, S.Gangs (G).Payroll_Count, O);
      if S.Gangs (G).Player then
         Log (S, Line (G_Dismissed, O));
      end if;
   end Let_Go;
   --  sys_economy.ts letGo.

   procedure Pay_Retainers (S : in out Population_State; G : Gang_Id) is
      N : constant Integer := Integer (S.Gangs (G).Payroll_Count);
      List : Member_List := S.Gangs (G).Payroll;
      Eff : array (1 .. Max_Pool) of Integer_32 := [others => -1];
      Total, Stage, Fear_Lost, Half, Floor_Fee, P : Integer_32 := 0;
   begin
      for J in 1 .. N loop
         Eff (J) := (if S.People (List (J)).Status = Active then Effective_Hostility (S.People (List (J)), G) else -1);
      end loop;
      --  most hostile first, stable
      for J in 2 .. N loop
         declare
            K : Integer := J;
            T : constant Integer_32 := List (J);
            E : constant Integer_32 := Eff (J);
         begin
            while K > 1 and then Eff (K - 1) < E loop
               List (K) := List (K - 1);
               Eff (K) := Eff (K - 1);
               K := K - 1;
            end loop;
            List (K) := T;
            Eff (K) := E;
         end;
      end loop;
      S.Gangs (G).Payroll := List;
      for J in 1 .. N loop
         P := List (J);
         if S.People (P).Status = Active then
            if Fear_Lost > 0 then
               Set_Fear (S.People (P), G, Fear_Of (S.People (P), G) - Fear_Lost);
            end if;
            Floor_Fee := Retainer_Quote (S, P, G) / 5;
            if Floor_Fee - S.People (P).Retainer > 0 then
               Shift_Attitude (S.People (P), G, Floor_Fee - S.People (P).Retainer, 0);
            end if;
            if Hostility_Of (S.People (P), G) - Fear_Of (S.People (P), G) > 128 then
               Shift_Attitude (S.People (P), G, 32, 0);
               Fear_Lost := Fear_Lost + 32;
               S.People (P).Quit_Payroll (G) := True;
               Let_Go (S, G, P);
            else
               Half := S.People (P).Retainer / 2;
               if Stage = 0 then
                  Total := Total + S.People (P).Retainer;
                  if S.Gangs (G).Cash - Total >= 0 then
                     if S.People (P).Retainer_Short then
                        Shift_Attitude (S.People (P), G, -(Hostility_Of (S.People (P), G) / 2), 0);
                        S.People (P).Retainer_Short := False;
                     end if;
                  else
                     Total := Total - (S.People (P).Retainer - Half);
                     Shift_Attitude (S.People (P), G, Hostility_Of (S.People (P), G) / 2, 0);
                     S.People (P).Retainer_Short := True;
                     Stage := 1;
                  end if;
               elsif Stage = 1 then
                  Total := Total + Half;
                  Shift_Attitude (S.People (P), G, Hostility_Of (S.People (P), G) / 2, 0);
                  S.People (P).Retainer_Short := True;
                  if S.Gangs (G).Cash - Total < 0 then
                     Total := Total - Half;
                     Shift_Attitude (S.People (P), G, Hostility_Of (S.People (P), G), 0);
                     Let_Go (S, G, P);
                     Stage := 2;
                  end if;
               else
                  Shift_Attitude (S.People (P), G, Hostility_Of (S.People (P), G), 0);
                  Let_Go (S, G, P);
               end if;
            end if;
         end if;
      end loop;
      if Total > 0 then
         Hood.Population.Books.Pay (S, G, Co_Upkeep, Total);  --  economy.ts:272
      end if;
   end Pay_Retainers;
   --  sys_economy.ts payOfficialRetainers (0x75DA90).

   ---------------------------------------------------------------------
   --  systems/law.ts weeklyLaw
   ---------------------------------------------------------------------

   type Roster is array (1 .. 64) of Integer_32;

   procedure Officials_Of (S : Population_State; R : Role; List : out Roster; N : out Integer_32) is
   begin
      List := [others => No_Id];
      N := 0;
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Kind = R and then S.People (P).Status = Active and then N < 64 then
            N := N + 1;
            List (Integer (N)) := P;
         end if;
      end loop;
   end Officials_Of;

   procedure Pick_Official
     (S : in out Population_State; Main : in out Hood.Random.Mulberry; R : Role; Who : out Integer_32)
   is
      List : Roster;
      N, Idx : Integer_32;
   begin
      Officials_Of (S, R, List, N);
      Pick (S, Main, N, Idx);
      Who := (if N > 0 then List (Integer (Idx) + 1) else No_Id);
   end Pick_Official;

   procedure Ensure_Court
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry)
   is
      List : Roster;
      N, Idx : Integer_32;
      X, Y : Long_Float;
   begin
      for R in Role range R_Judge .. R_Da loop
         Officials_Of (S, R, List, N);
         if N < 4 then
            X := 8.0;
            Y := 8.0;
            for B in Integer_32 range 0 .. C.Building_Count - 1 loop
               if Live (C, B) and then C.Buildings (B).Kind_Of = T_Courthouse then
                  Hood.Population.Walk.Door (S, C, B, X, Y);
                  exit;
               end if;
            end loop;
            while N < 4 loop
               Hood.Population.Setup.Create (S, Main, R, X, Y, Idx, Quality => 1.1);
               exit when Idx = No_Id;
               N := N + 1;
            end loop;
         end if;
      end loop;
   end Ensure_Court;
   --  courtOfficials.ts ensureCourtOfficials.

   procedure Release_Prisoners (S : in out Population_State) is
   begin
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Status = Jailed and then S.People (P).Jail_Weeks < 999 then
            S.People (P).Jail_Weeks := S.People (P).Jail_Weeks - 1;
            if S.People (P).Jail_Weeks <= 0 then
               S.People (P).Status := Active;
               S.People (P).Wanted := Max (0.0, S.People (P).Wanted - 40.0);
               Log (S, Line (G_Released, P));
            end if;
         end if;
      end loop;
   end Release_Prisoners;

   function Weight (S : Population_State; I : Integer) return Long_Float is
     (S.Crimes (I).Risk * (if Crime_Severity (S.Crimes (I).Kind) <= 2 then 0.35 else 1.0));

   function Counts (S : Population_State; I : Integer; P : Integer_32) return Boolean is
     (S.Crimes (I).Week = S.Week and then S.Crimes (I).Reported and then S.Crimes (I).Perp = P);

   procedure Investigate (S : in out Population_State; Main : in out Hood.Random.Mulberry) is
      Chief : constant Integer_32 := Police_Chief (S);
      Seen_Before : Boolean;
      Best : Integer;
      Wl : array (1 .. 256) of Integer := [others => 1];
      Wn : Integer;
      P : Integer_32;
      Risk, Sum : Long_Float;
      G : Gang_Ref;
      Ok : Boolean;
   begin
      for I in 1 .. Integer (S.Crime_Count) loop
         P := S.Crimes (I).Perp;
         if Counts (S, I, P) then
            Seen_Before := False;
            for J in 1 .. I - 1 loop
               if Counts (S, J, P) then
                  Seen_Before := True;
                  exit;
               end if;
            end loop;
            if not Seen_Before and then P in 0 .. S.Count - 1 and then S.People (P).Status = Active then
               --  his crimes by weight, highest first (stable), then the rest at 8 %
               Wn := 0;
               for J in I .. Integer (S.Crime_Count) loop
                  if Counts (S, J, P) and then Wn < Wl'Last then
                     Wn := Wn + 1;
                     declare
                        K : Integer := Wn;
                     begin
                        while K > 1 and then Weight (S, Wl (K - 1)) < Weight (S, J) loop
                           Wl (K) := Wl (K - 1);
                           K := K - 1;
                        end loop;
                        Wl (K) := J;
                     end;
                  end if;
               end loop;
               Best := Wl (1);
               Sum := 0.0;
               for K in 2 .. Wn loop
                  Sum := Sum + Weight (S, Wl (K)) * 0.08;
               end loop;
               G := S.Crimes (Best).Gang;
               if G /= 0 then
                  Risk := Weight (S, Best) + Sum;
                  Risk := Risk * (1.0 - (if Chief /= No_Id then S.People (Chief).Opinion (G) else 0.0) / 260.0);
                  Risk := Risk * (1.0 - Min (0.4, Long_Float (S.Gangs (G).Payroll_Count) * 0.04));
                  Chance_F (S, Main, Max (0.0, Min (0.95, Risk)), Ok);
                  if Ok then
                     Note_Member_Loss (S, S.People (P).Gang, P);
                     S.People (P).Status := Arrested;
                     Hood.Population.Walk.Clear_Destination (S, P);
                     S.People (P).Order := No_Id;
                     Report (S, S.People (P).Gang, Line (M_Picked_Up, P));
                     Log (S, Line (G_Arrested_For, P, Crime_Kind'Pos (S.Crimes (Best).Kind)));
                  end if;
               end if;
            end if;
         end if;
      end loop;
   end Investigate;
   --  law.ts:38-80 (no priority orders yet).

   procedure Squealers (S : in out Population_State; Main : in out Hood.Random.Mulberry) is
      Ok : Boolean;
   begin
      for B in Integer_32 range 0 .. S.Building_Count - 1 loop
         if S.Extra (B).Protect_Gang /= 0 and then S.Extra (B).State /= B_Destroyed then
            declare
               G : constant Gang_Id := S.Extra (B).Protect_Gang;
               O : constant Integer_32 := S.Extra (B).Owner_Person;
            begin
               if O /= No_Id and then S.People (O).Status = Active then
                  if S.Extra (B).Grievance > 1.4 or else S.People (O).Opinion (G) < -45.0 then
                     if not S.Extra (B).Refusing then
                        Chance_F (S, Main, 0.35, Ok);
                        if Ok then
                           S.Extra (B).Refusing := True;
                           Report (S, G, Line (M_Owner_Refuses, O));
                        end if;
                     end if;
                     if S.Extra (B).Refusing then
                        Chance_F (S, Main, 0.12, Ok);
                        if Ok then
                           S.Gangs (G).Evidence := Min (100.0, S.Gangs (G).Evidence + 5.0);
                           S.Gangs (G).Suspicion := Min (100.0, S.Gangs (G).Suspicion + 3.0);
                           Log (S, Line (G_Squealed, O, G));
                           Report (S, G, Line (M_Owner_Squealed, O));
                        end if;
                     end if;
                     if S.Extra (B).Refusing and then S.Extra (B).Grievance > 3.0 then
                        Chance_F (S, Main, 0.2, Ok);
                        if Ok then
                           S.Extra (B).Protect_Gang := 0;
                           S.Extra (B).Protect_Weekly := 0;
                           S.Extra (B).Refusing := False;
                           S.Extra (B).Grievance := 0.0;
                           S.City_Changed := True;
                        end if;
                     end if;
                  else
                     S.Extra (B).Grievance := Max (0.0, S.Extra (B).Grievance - 0.15);
                  end if;
               end if;
            end;
         end if;
      end loop;
   end Squealers;
   --  law.ts:81-112.

   procedure Open_Cases (S : in out Population_State; Main : in out Hood.Random.Mulberry) is
   begin
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Status = Arrested then
            declare
               Open  : Boolean := False;
               Gg    : constant Gang_Ref := S.People (P).Gang;
               Worst : Integer := 0;
               On    : Integer := 0;
               Jur   : Juror_List := [others => No_Id];
               Jn    : Integer_32 := 0;
               Idx   : Integer_32;
               Slot  : Integer := 0;
               Wits  : Case_Witnesses := [others => No_Id];
               Wn    : Integer_32 := 0;
               Judge, Da, Weeks : Integer_32;
            begin
               for K in S.Cases'Range loop
                  if S.Cases (K).Used and then S.Cases (K).Defendant = P
                    and then (S.Cases (K).Status in Awaiting | On_Trial_Now or else S.Cases (K).Weeks_To_Trial >= 0)
                  then
                     Open := True;
                  end if;
               end loop;
               if not Open then
                  if Gg = 0 then
                     S.People (P).Status := Active;
                  else
                     for K in 1 .. Integer (S.Crime_Count) loop
                        if S.Crimes (K).Perp = P
                          and then (Worst = 0 or else S.Crimes (K).Risk > S.Crimes (Worst).Risk)
                        then
                           Worst := K;
                        end if;
                     end loop;
                     if Worst /= 0 then
                        for J in 1 .. Integer (Integer_32'Min (4, S.Crimes (Worst).Witness_Count)) loop
                           Wn := Wn + 1;
                           Wits (Integer (Wn)) := S.Crimes (Worst).Witnesses (J);
                        end loop;
                     end if;
                     for Q in Integer_32 range 0 .. S.Count - 1 loop
                        if S.People (Q).Kind = R_Owner and then S.People (Q).Status = Active then
                           On := On + 1;
                           Owners (On) := Q;
                        end if;
                     end loop;
                     while Jn < 6 and then On > 0 loop
                        Int (S, Main, 0, Integer_32 (On) - 1, Idx);
                        Jn := Jn + 1;
                        Jur (Integer (Jn)) := Owners (Integer (Idx) + 1);
                        Owners (Integer (Idx) + 1 .. On - 1) := Owners (Integer (Idx) + 2 .. On);
                        On := On - 1;
                     end loop;
                     Pick_Official (S, Main, R_Judge, Judge);
                     Pick_Official (S, Main, R_Da, Da);
                     Int (S, Main, 2, 3, Weeks);
                     for K in S.Cases'Range loop
                        if not S.Cases (K).Used then
                           Slot := K;
                           exit;
                        end if;
                     end loop;
                     if Slot /= 0 then
                        S.Cases (Slot) :=
                          (Used => True, Id => S.Court_Seq, Defendant => P, Gang => Gg,
                           Crime => (if Worst /= 0 then S.Crimes (Worst).Kind else C_Racketeering),
                           Judge => Judge, Da => Da, Witness_Count => Wn, Witnesses => Wits,
                           Juror_Count => Jn, Jurors => Jur, Weeks_To_Trial => Weeks, Status => Awaiting,
                           Judge_Bribed => False, Knows_Witnesses => False, Knows_Jurors => False,
                           Strength => Min (100.0, 25.0 + Long_Float (Wn) * 14.0
                                            + (if Worst /= 0 then S.Crimes (Worst).Risk * 40.0 else 0.0)));
                        S.Court_Seq := S.Court_Seq + 1;
                        S.People (P).Status := On_Trial;
                        Report (S, Gg, Line (M_Stand_Trial, P, Crime_Kind'Pos (S.Cases (Slot).Crime)));
                     end if;
                  end if;
               end if;
            end;
         end if;
      end loop;
   end Open_Cases;
   --  law.ts:113-160. At most Max_Cases at once (proposed): past it a man
   --  waits arrested for a free slot.

   procedure Progress_Cases (S : in out Population_State; Main : in out Hood.Random.Mulberry) is
      N : Integer;
      D, L, Who : Integer_32;
      G : Gang_Ref;
      Reassigned : Boolean;
      Pros, Def, R, Da_Skill, Def_Skill : Long_Float;
      Lw, Fj, Weeks : Integer_32;
   begin
      Cases_By_Id (S, N);
      for J in 1 .. N loop
         declare
            Cs : Case_Rec renames S.Cases (Case_Order (J));
         begin
            if Cs.Status in Awaiting | On_Trial_Now then
               D := Cs.Defendant;
               G := Cs.Gang;
               if D = No_Id or else G = 0 or else S.People (D).Status = Dead then
                  Cs.Status := Dismissed;
               else
                  Reassigned := False;
                  if Cs.Judge = No_Id or else S.People (Cs.Judge).Kind /= R_Judge
                    or else S.People (Cs.Judge).Status /= Active
                  then
                     Pick_Official (S, Main, R_Judge, Who);
                     Cs.Judge := Who;
                     Cs.Judge_Bribed := False;
                     Reassigned := True;
                  end if;
                  if Cs.Da = No_Id or else S.People (Cs.Da).Kind /= R_Da or else S.People (Cs.Da).Status /= Active then
                     Pick_Official (S, Main, R_Da, Who);
                     Cs.Da := Who;
                     Reassigned := True;
                  end if;
                  if Reassigned then
                     Cs.Weeks_To_Trial := Integer_32'Max (2, Cs.Weeks_To_Trial);
                  end if;
                  Cs.Weeks_To_Trial := Cs.Weeks_To_Trial - 1;
                  if Cs.Weeks_To_Trial > 0 then
                     Cs.Status := On_Trial_Now;
                  elsif Cs.Judge_Bribed
                    or else (Cs.Judge /= No_Id and then S.People (Cs.Judge).Opinion (G) > 55.0)
                  then
                     Cs.Status := Dismissed;
                     Free_Defendant (S, D);
                     Log (S, Line (G_Dismissed, D));
                     Report (S, G, Line (M_Case_Dismissed, D));
                  else
                     L := S.Gangs (G).Lawyer;
                     Da_Skill := (if Cs.Da /= No_Id then Stars (S.People (Cs.Da), Intelligence) else 3.0);
                     Def_Skill := (if L /= No_Id and then S.People (L).Kind = R_Lawyer and then S.People (L).Gang = G
                                     and then S.People (L).Status = Active
                                   then Stars (S.People (L), Intelligence) else 0.5);
                     Lw := 0;
                     for K in 1 .. Integer (Cs.Witness_Count) loop
                        if S.People (Cs.Witnesses (K)).Status = Active
                          and then S.People (Cs.Witnesses (K)).Opinion (G) < 40.0
                        then
                           Lw := Lw + 1;
                        end if;
                     end loop;
                     Fj := 0;
                     for K in 1 .. Integer (Cs.Juror_Count) loop
                        if S.People (Cs.Jurors (K)).Status = Active
                          and then S.People (Cs.Jurors (K)).Opinion (G) > 25.0
                        then
                           Fj := Fj + 1;
                        end if;
                     end loop;
                     Pros := Cs.Strength * 0.6 + Long_Float (Lw) * 12.0 + Da_Skill * 6.0 + S.Gangs (G).Evidence * 0.25;
                     Def := Def_Skill * 16.0 + Long_Float (Fj) * 11.0 + 15.0;
                     Range_F (S, Main, 0.85, 1.15, R);
                     Pros := Pros * R;
                     Range_F (S, Main, 0.85, 1.15, R);
                     Def := Def * R;
                     if Pros > Def then
                        Cs.Status := Convicted;
                        Note_Member_Loss (S, G, D);
                        S.People (D).Status := Jailed;
                        if S.People (D).Kind = R_Boss then
                           S.People (D).Jail_Weeks := 999;
                        else
                           Int (S, Main, 2, 6, Weeks);
                           S.People (D).Jail_Weeks := Weeks;
                        end if;
                        Log (S, Line (G_Convicted, D, Crime_Kind'Pos (Cs.Crime)));
                        Report (S, G, Line (M_Convicted, D));
                     else
                        Cs.Status := Acquitted;
                        Free_Defendant (S, D);
                        Log (S, Line (G_Acquitted, D));
                        Report (S, G, Line (M_Acquitted, D));
                     end if;
                     S.Gangs (G).Evidence := Max (0.0, S.Gangs (G).Evidence - 8.0);
                     declare
                        I : Integer := 1;
                     begin
                        while I <= Integer (S.Crime_Count) loop
                           if S.Crimes (I).Perp = D and then S.Crimes (I).Week <= S.Week then
                              Drop_Crime (S, I);
                           else
                              I := I + 1;
                           end if;
                        end loop;
                     end;
                  end if;
               end if;
            end if;
         end;
      end loop;
      for J in 1 .. N loop
         declare
            Cs : Case_Rec renames S.Cases (Case_Order (J));
         begin
            if Cs.Status in Dismissed | Acquitted | Convicted then
               if Cs.Weeks_To_Trial < -1 then
                  Cs := (others => <>);
               else
                  Cs.Weeks_To_Trial := Cs.Weeks_To_Trial - 1;
               end if;
            end if;
         end;
      end loop;
   end Progress_Cases;
   --  law.ts:161-251.

   procedure Weekly_Law
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry)
   is
      I : Integer := 1;
   begin
      Ensure_Court (S, C, Main);
      Release_Prisoners (S);
      Investigate (S, Main);
      Squealers (S, Main);
      Open_Cases (S, Main);
      Progress_Cases (S, Main);
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Gang /= 0 then
            S.People (P).Wanted := Max (0.0, S.People (P).Wanted
              - (if S.People (P).Order = No_Id and then S.People (P).Status = Active then 6.0 else 2.0));
         end if;
      end loop;
      for B in Integer_32 range 0 .. C.Block_Count - 1 loop
         S.Heat (B) := Max (0.0, S.Heat (B) * 0.82);
      end loop;
      while I <= Integer (S.Crime_Count) loop
         if S.Week - S.Crimes (I).Week > 8 then
            Drop_Crime (S, I);
         else
            I := I + 1;
         end if;
      end loop;
   end Weekly_Law;
   --  law.ts:15-36 (no tax records before item 8).

   procedure Replace_Police_Chief
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry)
   is
      Old : constant Integer_32 := Police_Chief (S);
      N, Idx, Blk, P : Integer_32 := 0;
      Civic_Only : Boolean := False;
      X, Y : Long_Float;
      function Fits (B : Integer_32) return Boolean is
        (C.Blocks (B).Merged_Into = No_Id and then (not Civic_Only or else C.Blocks (B).Area = Civic));
   begin
      if Old /= No_Id and then S.People (Old).Status not in Dead | Jailed then
         return;
      end if;
      for B in Integer_32 range 0 .. C.Block_Count - 1 loop
         if C.Blocks (B).Merged_Into = No_Id and then C.Blocks (B).Area = Civic then
            Civic_Only := True;
         end if;
      end loop;
      for B in Integer_32 range 0 .. C.Block_Count - 1 loop
         if Fits (B) then
            N := N + 1;
         end if;
      end loop;
      Pick (S, Main, N, Idx);
      Blk := No_Id;
      for B in Integer_32 range 0 .. C.Block_Count - 1 loop
         if Fits (B) then
            if Idx = 0 then
               Blk := B;
               exit;
            end if;
            Idx := Idx - 1;
         end if;
      end loop;
      if Blk = No_Id then
         return;
      end if;
      Pavement (C.Blocks (Blk), S.Next_Id, X, Y);
      Hood.Population.Setup.Create (S, Main, R_Police_Chief, X, Y, P, Quality => 1.15);
      if P /= No_Id then
         Log (S, Line (G_New_Chief, P));
      end if;
   end Replace_Police_Chief;
   --  officials.ts replacePoliceChief.

   procedure Weekly_Protection_Fear (S : in out Population_State) is
      O : Integer_32;
      G : Gang_Ref;
   begin
      for B in Integer_32 range 0 .. S.Building_Count - 1 loop
         O := S.Extra (B).Owner_Person;
         G := S.Extra (B).Protect_Gang;
         if G /= 0 and then O /= No_Id and then S.People (O).Status not in Dead | Jailed
           and then S.People (O).Gang = 0
           and then S.Extra (B).Collected_Week /= S.Week - 1 and then S.Extra (B).Refused_Week /= S.Week - 1
         then
            Shift_Attitude (S.People (O), G, 0, -Fear_Lost_Uncollected);
         end if;
      end loop;
   end Weekly_Protection_Fear;
   --  attitudes.ts weeklyProtectionFear.

   procedure Rebuild_Command (S : in out Population_State; C : Hood.City.City_State) is
      function Away (P : Integer_32) return Boolean is
        (P = No_Id or else S.People (P).Status in Dead | Jailed | Kidnapped);
   begin
      for G in Gang_Id loop
         if not S.Gangs (G).Eliminated and then S.Gangs (G).Boss /= No_Id then
            declare
               K : Integer := 1;
               Before : Integer_32;
            begin
               while K <= Integer (S.Gangs (G).Crew_Total) loop
                  Before := S.Gangs (G).Crew_Total;
                  if Away (S.Crews (S.Gangs (G).Crews (K)).Lieutenant) then
                     Replace_Lieutenant (S, C, S.Gangs (G).Crews (K));
                  end if;
                  if S.Gangs (G).Crew_Total = Before then
                     K := K + 1;
                  end if;
               end loop;
            end;
            declare
               Live_Crews : Boolean := False;
               Heir : Integer_32 := No_Id;
               procedure Consider (P : Integer_32) is
               begin
                  if P /= No_Id and then S.People (P).Status = Active
                    and then (Heir = No_Id or else Org_Int (S, P) > Org_Int (S, Heir))
                  then
                     Heir := P;
                  end if;
               end Consider;
            begin
               for J in 1 .. Integer (S.Gangs (G).Crew_Total) loop
                  Live_Crews := Live_Crews or else not Away (S.Crews (S.Gangs (G).Crews (J)).Lieutenant);
               end loop;
               if not Live_Crews then
                  for J in 1 .. Integer (S.Gangs (G).Pool_Count) loop
                     Consider (S.Gangs (G).Pool (J));
                  end loop;
                  for B in Integer_32 range 0 .. C.Building_Count - 1 loop
                     if Live (C, B) and then S.Extra (B).Owner_Gang = G then
                        Consider (S.Extra (B).Manager);
                     end if;
                  end loop;
                  if Heir /= No_Id then
                     declare
                        B : constant Integer_32 := S.People (Heir).Building;
                     begin
                        if B /= No_Id then
                           if S.Extra (B).Manager = Heir then
                              S.Extra (B).Manager := No_Id;
                           end if;
                           S.People (Heir).Building := No_Id;
                        end if;
                     end;
                     Promote_To_Lieutenant (S, C, G, Heir);
                     Log (S, Line (G_New_Lieutenant, Heir, G));
                  end if;
               end if;
            end;
         end if;
      end loop;
   end Rebuild_Command;
   --  sim.ts:570-612 (new men are hired in the gangs' turns).

   ---------------------------------------------------------------------
   --  The lawyer's errands (specialistJobs.ts)
   ---------------------------------------------------------------------

   function Lawyer_Of (S : Population_State; G : Gang_Id) return Integer_32 is
      L : constant Integer_32 := S.Gangs (G).Lawyer;
   begin
      if L /= No_Id and then S.People (L).Kind = R_Lawyer and then S.People (L).Gang = G
        and then S.People (L).Status = Active
      then
         return L;
      end if;
      return No_Id;
   end Lawyer_Of;
   --  specialists.ts availableSpecialist.

   function Lawyer_Free (S : Population_State; G : Gang_Id) return Integer_32 is (Lawyer_Of (S, G));

   function Handles_Takings (S : Population_State; G : Gang_Id; P : Integer_32) return Boolean is
   begin
      for K in 1 .. Integer (S.Gangs (G).Crew_Total) loop
         if S.Gangs (G).Crews (K) /= No_Id and then S.Crews (S.Gangs (G).Crews (K)).Lieutenant = P then
            return True;
         end if;
      end loop;
      for B in Integer_32 range 0 .. S.Building_Count - 1 loop
         if S.Extra (B).Owner_Gang = G and then S.Extra (B).Manager = P then
            return True;
         end if;
      end loop;
      return False;
   end Handles_Takings;
   --  v0.8.0: a crew's lieutenant or a business's manager.

   function Eligible (S : Population_State; G : Gang_Id; Kind : Job_Kind; P : Integer_32) return Boolean is
     (P in 0 .. S.Count - 1
      and then (S.People (P).Status = Active or else (Kind = J_Audit and then S.People (P).Status = On_Trial))
      and then (case Kind is
                   when J_Bribe_Officials => Bribable (S.People (P)),
                   when J_Employ_Police =>
                      S.People (P).Kind = R_Police and then S.People (P).Employed_By = 0
                      and then not S.People (P).Quit_Payroll (G),
                   when J_Audit =>
                      S.People (P).Gang = G and then S.People (P).Kind in R_Hood | R_Lieutenant
                      and then Handles_Takings (S, G, P)));
   --  specialistJobs.ts specialistTargetEligible.

   function Actor_Of (S : Population_State; G : Gang_Id; Kind : Job_Kind) return Integer_32 is
     (if Kind = J_Audit then Hood.Population.Books.Accountant_Of (S, G) else Lawyer_Of (S, G));
   --  specialistJobs.ts:17 roleFor: the audit is the accountant's.

   function Started (S : Population_State; J : Job_Rec) return Boolean is
     (J.Cursor > 0 or else J.Phase = Jp_Working or else S.People (J.Person).Walking);

   function Active_Job (J : Job_Rec) return Boolean is (J.Used and then J.Cursor < J.Count);

   procedure Queue_Job
     (S : in out Population_State; G : Gang_Id; Kind : Job_Kind; Target : Integer_32; Result : out Queue_Result)
   is
      L : constant Integer_32 := Actor_Of (S, G, Kind);
      Price : Integer_32 := 0;
      Slot : Integer := 0;
      Pending : Integer_32 := 0;
   begin
      if L = No_Id then
         Result := Q_No_Lawyer;
         return;
      end if;
      if not Eligible (S, G, Kind, Target) then
         Result := Q_Not_Eligible;
         return;
      end if;
      if Kind = J_Bribe_Officials then
         Price := Bribe_Price (S, Target, G);
      end if;
      if Price > S.Gangs (G).Cash then
         Result := Q_Price;
         return;
      end if;
      if Kind = J_Audit then
         --  one audit a week: a queued one takes the new subject
         for K in S.Jobs'Range loop
            if Active_Job (S.Jobs (K)) and then S.Jobs (K).Gang = G and then S.Jobs (K).Kind = J_Audit then
               if Started (S, S.Jobs (K)) then
                  Result := Q_Audit_Reserved;
                  return;
               end if;
               S.Jobs (K).Targets (1) := Target;
               S.Gangs (G).Audit_Target := Target;
               Result := Q_Ok;
               return;
            end if;
         end loop;
      end if;
      for K in S.Jobs'Range loop
         if Active_Job (S.Jobs (K)) and then S.Jobs (K).Gang = G and then S.Jobs (K).Kind /= J_Audit
           and then Kind /= J_Audit
         then
            Pending := Pending + S.Jobs (K).Count - S.Jobs (K).Cursor;
            for T in Integer (S.Jobs (K).Cursor) + 1 .. Integer (S.Jobs (K).Count) loop
               if S.Jobs (K).Kind = Kind and then S.Jobs (K).Targets (T) = Target then
                  Result := Q_Already;
                  return;
               end if;
            end loop;
            if S.Jobs (K).Kind = Kind and then S.Jobs (K).Count < Max_Job_Targets then
               Slot := K;
            end if;
         end if;
      end loop;
      if Pending >= Max_Job_Targets then
         Result := Q_Full;
         return;
      end if;
      if Slot = 0 then
         for K in S.Jobs'Range loop
            if not S.Jobs (K).Used then
               Slot := K;
               S.Jobs (K) := (Used => True, Gang => G, Kind => Kind, Person => L, others => <>);
               exit;
            end if;
         end loop;
      end if;
      if Slot = 0 then
         Result := Q_Full;
         return;
      end if;
      declare
         J : Job_Rec renames S.Jobs (Slot);
      begin
         J.Count := J.Count + 1;
         J.Targets (Integer (J.Count)) := Target;
         J.Amounts (Integer (J.Count)) := Price;
      end;
      if Kind = J_Audit then
         S.Gangs (G).Audit_Target := Target;
      end if;
      Result := Q_Ok;
   end Queue_Job;
   --  specialistJobs.ts queueSpecialistJob: sixteen visits pending at most.

   procedure Send_Home (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id; P : Integer_32) is
      X, Y : Long_Float;
      Office : Integer_32 := No_Id;
   begin
      for B in Integer_32 range 0 .. C.Building_Count - 1 loop
         if Live (C, B) and then S.Extra (B).Owner_Gang = G and then S.Extra (B).Is_HQ then
            Office := B;
            exit;
         end if;
      end loop;
      if Office /= No_Id and then S.People (P).Status = Active then
         Hood.Population.Walk.Door (S, C, Office, X, Y);
         Hood.Population.Transport.Set_Destination (S, C, P, X, Y);
      else
         Hood.Population.Walk.Clear_Destination (S, P);
      end if;
   end Send_Home;

   procedure Finish_Job (S : in out Population_State; C : Hood.City.City_State; K : Integer; Failed : Boolean) is
      J : Job_Rec renames S.Jobs (K);
   begin
      if Failed then
         for T in Integer (J.Cursor) + 1 .. Integer (J.Count) loop
            Report (S, J.Gang, Line (M_Job_Failed, Job_Kind'Pos (J.Kind), J.Targets (T)));
         end loop;
      end if;
      if J.Kind = J_Audit and then (Failed or else not S.Gangs (J.Gang).Audit_Done) then
         S.Gangs (J.Gang).Audit_Target := No_Id;
      end if;
      J.Cursor := J.Count;
      J.Phase := Jp_Travelling;
      if J.Person /= No_Id and then S.People (J.Person).Gang = J.Gang and then S.People (J.Person).SO = SO_None then
         Send_Home (S, C, J.Gang, J.Person);
      end if;
   end Finish_Job;

   procedure Cancel_Jobs (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id) is
   begin
      for K in S.Jobs'Range loop
         if S.Jobs (K).Used and then S.Jobs (K).Gang = G and then S.Jobs (K).Kind /= J_Audit then
            if Active_Job (S.Jobs (K)) and then S.Phase = Week_Running
              and then (S.Jobs (K).Cursor > 0 or else S.Jobs (K).Phase = Jp_Working
                        or else S.People (S.Jobs (K).Person).Walking)
            then
               Finish_Job (S, C, K, Failed => False);
            end if;
            S.Jobs (K) := (others => <>);
         end if;
      end loop;
   end Cancel_Jobs;
   --  specialistJobs.ts cancelSpecialistJob.

   function In_Meeting (S : Population_State; P : Integer_32) return Boolean is
   begin
      for K in S.Jobs'Range loop
         if Active_Job (S.Jobs (K)) then
            if S.Jobs (K).Person = P then
               return True;
            end if;
            if S.Jobs (K).Targets (Integer (S.Jobs (K).Cursor) + 1) = P
              and then (S.Jobs (K).Phase = Jp_Working or else S.Jobs (K).Cursor > 0
                        or else S.People (S.Jobs (K).Person).Walking)
            then
               return True;
            end if;
         end if;
      end loop;
      return False;
   end In_Meeting;
   --  specialistParticipants and specialistVisitTargets.

   procedure Visit_Position (S : Population_State; C : Hood.City.City_State; P : Integer_32; X, Y : out Long_Float) is
      B : constant Integer_32 := S.People (P).Building;
      G : constant Gang_Ref := S.People (P).Gang;
   begin
      X := S.People (P).X;
      Y := S.People (P).Y;
      if not S.People (P).Walking and then S.People (P).Order = No_Id and then S.People (P).SO = SO_None then
         if B /= No_Id then
            Hood.Population.Walk.Door (S, C, B, X, Y);
         elsif G /= 0 then
            for O in Integer_32 range 0 .. C.Building_Count - 1 loop
               if Live (C, O) and then S.Extra (O).Is_HQ and then S.Extra (O).Owner_Gang = G
                 and then Dist (C.Lots (C.Buildings (O).Lot).CX, C.Lots (C.Buildings (O).Lot).CY,
                                S.People (P).X, S.People (P).Y) < 2.0
               then
                  Hood.Population.Walk.Door (S, C, O, X, Y);
                  exit;
               end if;
            end loop;
         end if;
      end if;
   end Visit_Position;
   --  specialistJobs.ts visitPosition.

   function Office_Here (S : Population_State; C : Hood.City.City_State; G : Gang_Id; P : Integer_32) return Integer_32 is
   begin
      for O in Integer_32 range 0 .. C.Building_Count - 1 loop
         if Live (C, O) and then S.Extra (O).Is_HQ and then S.Extra (O).Owner_Gang = G
           and then Dist (C.Lots (C.Buildings (O).Lot).CX, C.Lots (C.Buildings (O).Lot).CY,
                          S.People (P).X, S.People (P).Y) < 2.0
         then
            return O;
         end if;
      end loop;
      return No_Id;
   end Office_Here;
   --  specialistJobs.ts:179: the gang's office within 2 m of him.

   procedure Tick_Jobs
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry)
   is
      pragma Unreferenced (Main);
      Busy : array (Gang_Id, Job_Kind) of Boolean := [others => [others => False]];
      L, T : Integer_32;
      G : Gang_Id;
      X, Y : Long_Float;
      Ok : Boolean;
   begin
      for K in S.Jobs'Range loop
         if Active_Job (S.Jobs (K))
           and then not Busy (S.Jobs (K).Gang, (if S.Jobs (K).Kind = J_Audit then J_Audit else J_Bribe_Officials))
         then
            --  one errand at a time for each specialist (activeActors)
            G := S.Jobs (K).Gang;
            L := Actor_Of (S, G, S.Jobs (K).Kind);
            if L = No_Id or else L /= S.Jobs (K).Person or else S.People (L).SO /= SO_None
              or else (S.People (L).Escape /= No_Id
                       and then S.Incidents (Integer (S.People (L).Escape)).Week = S.Week)
              or else S.People (L).Response /= No_Id
            then
               Finish_Job (S, C, K, Failed => True);
            else
               Busy (G, (if S.Jobs (K).Kind = J_Audit then J_Audit else J_Bribe_Officials)) := True;
               declare
                  J : Job_Rec renames S.Jobs (K);
               begin
                  if J.Cursor = 0 and then J.Phase = Jp_Travelling and then J.Work_Left = 0.0
                    and then (S.People (L).Building /= No_Id or else Office_Here (S, C, G, L) /= No_Id)
                  then
                     --  setting out: out of the office onto its doorstep (an
                     --  office he stands in, as a new hire does: v0.8.0)
                     Hood.Population.Walk.Door
                       (S, C, (if S.People (L).Building /= No_Id then S.People (L).Building
                               else Office_Here (S, C, G, L)), X, Y);
                     S.People (L).X := X;
                     S.People (L).Y := Y;
                     S.People (L).Building := No_Id;
                     S.People (L).In_Vehicle := False;
                     Hood.Population.Walk.Clear_Destination (S, L);
                  end if;
                  if J.Kind = J_Employ_Police and then S.Gangs (G).Hires >= Tour_Capacity then
                     Finish_Job (S, C, K, Failed => True);
                  else
                     T := J.Targets (Integer (J.Cursor) + 1);
                     if not Eligible (S, G, J.Kind, T) then
                        Report (S, G, Line (M_Job_Failed, Job_Kind'Pos (J.Kind), T));
                        J.Cursor := J.Cursor + 1;
                        J.Phase := Jp_Travelling;
                        J.Work_Left := 0.0;
                        if J.Cursor >= J.Count then
                           Finish_Job (S, C, K, Failed => False);
                        end if;
                     else
                        Visit_Position (S, C, T, X, Y);
                        if J.Phase = Jp_Working and then Dist (S.People (L).X, S.People (L).Y, X, Y) > 3.0 then
                           J.Phase := Jp_Travelling;
                        end if;
                        if J.Phase = Jp_Travelling then
                           if Dist (S.People (L).X, S.People (L).Y, X, Y) <= 3.0 then
                              Hood.Population.Walk.Clear_Destination (S, L);
                              J.Phase := Jp_Working;
                           else
                              if not S.People (L).Walking
                                or else Dist (S.People (L).DX, S.People (L).DY, X, Y) > 10.0
                              then
                                 Hood.Population.Transport.Set_Destination (S, C, L, X, Y);
                              end if;
                              if Hood.Population.Transport.Step_Person (S, C, L, Traffic => True)
                                and then Dist (S.People (L).X, S.People (L).Y, X, Y) <= 3.0
                              then
                                 J.Phase := Jp_Working;
                              end if;
                           end if;
                           if J.Phase = Jp_Working and then J.Work_Left <= 0.0 then
                              J.Work_Left := Long_Float (if J.Kind = J_Audit then Audit_Work_Minutes
                                                         else Job_Work_Minutes);
                           end if;
                        else
                           J.Work_Left := Max (0.0, J.Work_Left - 1.0);
                           if J.Work_Left <= 0.0 then
                              if J.Kind = J_Bribe_Officials then
                                 Complete_Bribe (S, G, T, J.Amounts (Integer (J.Cursor) + 1), Ok);
                              elsif J.Kind = J_Audit then
                                 S.Gangs (G).Audit_Done := True;   --  the books were inspected
                                 Ok := True;
                              else
                                 Complete_Employment (S, G, T, Ok);
                                 if Ok then
                                    S.Gangs (G).Hires := S.Gangs (G).Hires + 1;
                                 end if;
                              end if;
                              if not Ok then
                                 Report (S, G, Line (M_Job_Failed, Job_Kind'Pos (J.Kind), T));
                              end if;
                              J.Cursor := J.Cursor + 1;
                              J.Phase := Jp_Travelling;
                              J.Work_Left := 0.0;
                              if J.Cursor >= J.Count then
                                 Report (S, G, Line (M_Job_Done, Job_Kind'Pos (J.Kind), T));
                                 Finish_Job (S, C, K, Failed => False);
                              end if;
                           end if;
                        end if;
                     end if;
                  end if;
               end;
            end if;
         end if;
      end loop;
   end Tick_Jobs;
   --  specialistJobs.ts tickSpecialistJobs: one visit after another, in
   --  the order given; a failed visit is reported and the next begins.

   procedure Settle_Jobs (S : in out Population_State; C : Hood.City.City_State) is
   begin
      for K in S.Jobs'Range loop
         if Active_Job (S.Jobs (K)) then
            Finish_Job (S, C, K, Failed => True);
         end if;
         S.Jobs (K) := (others => <>);
      end loop;
   end Settle_Jobs;
   --  specialistJobs.ts settleSpecialistJobs; the week's jobs are cleared.

end Hood.Population.Law;
