with Interfaces;
with Hood.Floats;
with Hood.Tables;
with Hood.Population.Kit;
with Hood.Population.Law;
with Hood.Population.Crews;
with Hood.Population.Orders;
with Hood.Population.Setup;
with Hood.Population.Walk;
with Hood.Population.Transport;

package body Hood.Population.Damage is

   use Hood.Floats;
   use Hood.Population.Kit;

   Minutes_Per_Second : constant Long_Float := 10.0 / 3.0;
   function Secs (V : Long_Float) return Long_Float is (V * Minutes_Per_Second);
   --  burningEscape.ts BURNING_TIMING (seconds)
   Flee      : constant Long_Float := 4.2;
   Death     : constant Long_Float := 4.5;
   Door_Exit : constant Long_Float := 1.0;

   function Municipal (C : Hood.City.City_State; B : Integer_32) return Boolean is
     (Hood.Tables.Type_Class (C.Buildings (B).Kind_Of) = Hood.Tables.Municipal);

   --  execution.ts releaseManager: the manager walks back to the gang.
   procedure Release_Manager (S : in out Population_State; C : Hood.City.City_State; B : Integer_32) is
      M : constant Integer_32 := S.Extra (B).Manager;
      G : constant Gang_Ref := S.Extra (B).Owner_Gang;
   begin
      if M = No_Id then
         return;
      end if;
      S.Extra (B).Manager := No_Id;
      S.People (M).Building := No_Id;
      if G /= 0 then
         if not (for some K in 1 .. Integer (S.Gangs (G).Pool_Count) => S.Gangs (G).Pool (K) = M) then
            Hood.Population.Crews.Join_Pool (S, G, M);
         end if;
         Hood.Population.Orders.Send_Home (S, C, M);
      end if;
   end Release_Manager;

   procedure Damage_Building
     (S : in out Population_State; C : in out Hood.City.City_State; B : Integer_32; Severity : Long_Float)
   is
      E : Building_Extra renames S.Extra (B);
   begin
      if Municipal (C, B) or else E.State = B_Destroyed then
         return;
      end if;
      E.Repair_Week := -1;
      if Severity >= 0.8 and then E.State = B_Damaged then
         Destroy_Building (S, C, B);
         return;
      end if;
      E.State := B_Damaged;
      E.Repair_Cost := Round_Int
        (Long_Float (Hood.Tables.Type_Cost (C.Buildings (B).Kind_Of)) * (0.18 + Severity * 0.3));
      Release_Manager (S, C, B);
      if E.Hides /= No_Id and then S.Extra (E.Hides).State = B_Trading then
         S.Extra (E.Hides).State := B_Ceased;
      end if;
      S.City_Changed := True;
   end Damage_Building;

   procedure Burn_Building (S : in out Population_State; C : in out Hood.City.City_State; B : Integer_32) is
   begin
      if Municipal (C, B) then
         return;
      end if;
      Damage_Building (S, C, B, 0.85);
      S.Extra (B).Fire_Week := S.Week;
      S.Extra (B).Fire_Injured := 0;
      S.Extra (B).Fire_Dead := 0;
   end Burn_Building;

   procedure Destroy_Building (S : in out Population_State; C : in out Hood.City.City_State; B : Integer_32) is
      E : Building_Extra renames S.Extra (B);
      Blk : constant Integer_32 := C.Buildings (B).Block;
   begin
      if Municipal (C, B) then
         return;
      end if;
      E.Repair_Week := -1;
      E.Fbi_Raid_Week := -1;
      Release_Manager (S, C, B);
      if E.Hides /= No_Id then
         S.Extra (E.Hides).State := B_Ceased;
         S.Extra (E.Hides).Front_Of := No_Id;
         E.Hides := No_Id;
      end if;
      if E.Front_Of /= No_Id then
         if S.Extra (E.Front_Of).Hides = B then
            S.Extra (E.Front_Of).Hides := No_Id;
         end if;
         E.Front_Of := No_Id;
      end if;
      E.State := B_Destroyed;
      E.Protect_Gang := 0;
      E.Protect_Weekly := 0;
      E.Is_HQ := False;
      C.Blocks (Blk).Squalor := Integer_32'Min (100, C.Blocks (Blk).Squalor + 6);
      S.City_Changed := True;
   end Destroy_Building;

   function New_Slot (S : Population_State) return Natural is
   begin
      for K in S.Incidents'Range loop
         if not S.Incidents (K).Used then
            return K;
         end if;
      end loop;
      return 0;
   end New_Slot;

   function Escaping_This_Week (S : Population_State; P : Integer_32) return Boolean is
     (S.People (P).Escape /= No_Id and then S.Incidents (Integer (S.People (P).Escape)).Used
      and then S.Incidents (Integer (S.People (P).Escape)).Week = S.Week);

   procedure Start_Emergency
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry;
      B : Integer_32; Fire : Boolean; Culprit : Integer_32 := No_Id;
      Delay_S : Long_Float := 0.0)
   is
      L : Hood.City.Lot_Rec renames C.Lots (C.Buildings (B).Lot);
      Blk : constant Integer_32 := C.Buildings (B).Block;
      RX : constant Long_Float := Long_Float (Block_Rect_X (C.Blocks (Blk)));
      RY : constant Long_Float := Long_Float (Block_Rect_Y (C.Blocks (Blk)));
      RW : constant Long_Float := Long_Float (Block_Rect_W (C.Blocks (Blk)));
      RH : constant Long_Float := Long_Float (Block_Rect_H (C.Blocks (Blk)));
      PX, PY : Long_Float;
      NX, NY : Long_Float := 0.0;
      Start : constant Long_Float := Long_Float (S.Minute) + Delay_S * Minutes_Per_Second;
      Residents : array (1 .. 3) of Integer_32 := [others => No_Id];
      NRes : Integer := 0;
      Burning : Integer_32 := No_Id;
      K : Natural;
      Fatal : Boolean;
      Player : Gang_Ref := 0;
      Hides : constant Integer_32 := S.Extra (B).Hides;
   begin
      Hood.Population.Walk.Door (S, C, B, PX, PY);
      declare
         --  lot.facing when the city has one, else from the door against
         --  the lot centre (buildingEmergency.ts:27-28).
         F : constant Hood.Tables.Facing :=
           (if not C.Standard then L.Face
            elsif abs (PX - L.CX) > abs (PY - L.CY) then
              (if PX < L.CX then Hood.Tables.West else Hood.Tables.East)
            elsif PY < L.CY then Hood.Tables.North else Hood.Tables.South);
      begin
         case F is
            when Hood.Tables.East  => NX := 1.0;
            when Hood.Tables.West  => NX := -1.0;
            when Hood.Tables.South => NY := 1.0;
            when Hood.Tables.North => NY := -1.0;
         end case;
      end;
      --  Those actually inside, at most three.
      for P in Integer_32 range 0 .. S.Count - 1 loop
         exit when NRes = 3;
         declare
            Pr : Person_Rec renames S.People (P);
         begin
            if Pr.Status = Active and then not Escaping_This_Week (S, P)
              and then (Pr.Building = B or else (Hides /= No_Id and then Pr.Building = Hides))
              and then not Pr.In_Vehicle and then not Pr.Walking
              and then Dist (Pr.X, Pr.Y, L.CX, L.CY) < 20.0
            then
               NRes := NRes + 1;
               Residents (NRes) := P;
            end if;
         end;
      end loop;
      for I in 1 .. NRes loop
         declare
            P : constant Integer_32 := Residents (I);
            J : constant Long_Float := Long_Float (I - 1);
            Sgn : constant Long_Float := (if (I - 1) mod 2 = 1 then -1.0 else 1.0);
            EX : Long_Float := PX + NY * Sgn * (7.0 + J);
            EY : Long_Float := PY - NX * Sgn * (7.0 + J);
         begin
            if NX /= 0.0 then
               EY := Max (RY + 1.5, Min (RY + RH - 1.5, EY));
            else
               EX := Max (RX + 1.5, Min (RX + RW - 1.5, EX));
            end if;
            Chance_F (S, Main, (if Fire then 0.25 else 0.5), Fatal);
            K := New_Slot (S);
            if K /= 0 then
               S.Incidents (K) :=
                 (Used => True, Kind => I_Escape, Person => P, Building => B, Fatal => Fatal, Week => S.Week,
                  Start => Start + Secs (0.3) * J, Until_M => 0.0, Arrived => 0, Stage => 0, Role_Of => 0,
                  Gang => (if Culprit /= No_Id then S.People (Culprit).Gang else 0), Perp => Culprit,
                  AX => PX - NX * 1.6, AY => PY - NY * 1.6, BX => PX, BY => PY, EX => EX, EY => EY,
                  Resume => False);
               S.People (P).Escape := Integer_32 (K);
               S.People (P).X := PX - NX * 1.6;
               S.People (P).Y := PY - NY * 1.6;
               if S.People (P).Vehicle /= No_Id then
                  Hood.Population.Transport.Dismount (S, P);
               end if;
               S.People (P).In_Vehicle := False;
               S.People (P).Order := No_Id;
               S.People (P).SO := SO_None;
               Hood.Population.Walk.Clear_Destination (S, P);
               if Fatal and then Burning = No_Id then
                  Burning := P;
               end if;
            end if;
         end;
      end loop;
      if Burning /= No_Id then
         --  Bystanders on this pavement recoil (at most six, nearest first).
         declare
            By : array (1 .. 6) of Integer_32 := [others => No_Id];
            NB : Integer := 0;
            function Near (P : Integer_32) return Long_Float is (Dist (S.People (P).X, S.People (P).Y, PX, PY));
         begin
            for P in Integer_32 range 0 .. S.Count - 1 loop
               declare
                  Pr : Person_Rec renames S.People (P);
               begin
                  if Pr.Kind = R_Citizen and then Pr.Status = Active and then Pr.Building = No_Id
                    and then not Pr.In_Vehicle and then not Escaping_This_Week (S, P) and then Pr.Shock = No_Id
                    and then Pr.Order = No_Id and then Pr.SO = SO_None
                    and then abs ((Pr.X - PX) * NX + (Pr.Y - PY) * NY) < 2.0
                    and then Near (P) < 15.0
                  then
                     --  insertion by distance (stable), keeping the six nearest
                     declare
                        At_K : Integer := NB + 1;
                     begin
                        for Q in 1 .. NB loop
                           if Near (P) < Near (By (Q)) then
                              At_K := Q;
                              exit;
                           end if;
                        end loop;
                        if At_K <= 6 then
                           for Q in reverse At_K + 1 .. Integer'Min (6, NB + 1) loop
                              By (Q) := By (Q - 1);
                           end loop;
                           By (At_K) := P;
                           NB := Integer'Min (6, NB + 1);
                        end if;
                     end;
                  end if;
               end;
            end loop;
            for I in 1 .. NB loop
               declare
                  P : constant Integer_32 := By (I);
                  Pr : Person_Rec renames S.People (P);
                  J : constant Long_Float := Long_Float (I - 1);
                  Side : constant Long_Float := (if (Pr.X - PX) * NY - (Pr.Y - PY) * NX >= 0.0 then 1.0 else -1.0);
                  TX : Long_Float := Pr.X + NY * Side * 0.55;
                  TY : Long_Float := Pr.Y - NX * Side * 0.55;
               begin
                  if NX /= 0.0 then
                     TY := Max (Min (RY + 1.0, Pr.Y), Min (Max (RY + RH - 1.0, Pr.Y), TY));
                  else
                     TX := Max (Min (RX + 1.0, Pr.X), Min (Max (RX + RW - 1.0, Pr.X), TX));
                  end if;
                  K := New_Slot (S);
                  if K /= 0 then
                     S.Incidents (K) :=
                       (Used => True, Kind => I_Shock, Person => P, Building => B, Fatal => False, Week => S.Week,
                        Start => Start + Secs (0.8 + J * 0.17), Until_M => Start + Secs (14.7 + J * 0.17),
                        Arrived => 0, Stage => 0, Role_Of => 0, Gang => 0, Perp => Burning,
                        AX => TX, AY => TY, BX => Pr.DX, BY => Pr.DY, EX => Pr.X, EY => Pr.Y, Resume => Pr.Walking);
                     Pr.Shock := Integer_32 (K);
                     Hood.Population.Walk.Clear_Destination (S, P);
                  end if;
               end;
            end loop;
         end;
      end if;
      --  Responders: the nearest policeman, two firemen, a reporter.
      declare
         HX, HY : Long_Float;
         Station : Integer_32 := No_Id;
         SD : Long_Float := Long_Float'Last;
         Firemen : Integer := 0;
         Idx : Integer_32;
         Resp : array (1 .. 4) of Integer_32 := [others => No_Id];
         NResp : Integer := 0;
         function Available (P : Integer_32) return Boolean is
           (S.People (P).Status = Active and then S.People (P).Response = No_Id
            and then not Escaping_This_Week (S, P) and then S.People (P).SO = SO_None
            and then S.People (P).Order = No_Id and then not S.People (P).In_Vehicle);
         procedure Nearest (Kind : Role; N : Integer; Skip_Owner : Boolean := False) is
            Taken : Integer := 0;
            Best : Integer_32;
            BD, D : Long_Float;
         begin
            while Taken < N loop
               Best := No_Id;
               BD := Long_Float'Last;
               for P in Integer_32 range 0 .. S.Count - 1 loop
                  if S.People (P).Kind = Kind and then Available (P)
                    and then (for all Q in 1 .. NResp => Resp (Q) /= P)
                    and then (not Skip_Owner or else S.People (P).Building = No_Id
                              or else S.Extra (S.People (P).Building).Owner_Person /= P)
                  then
                     D := Dist (S.People (P).X, S.People (P).Y, PX, PY);
                     if D < BD then
                        BD := D;
                        Best := P;
                     end if;
                  end if;
               end loop;
               exit when Best = No_Id;
               NResp := NResp + 1;
               Resp (NResp) := Best;
               Taken := Taken + 1;
            end loop;
         end Nearest;
      begin
         for Q in Integer_32 range 0 .. S.Building_Count - 1 loop
            if Q /= B and then not C.Buildings (Q).Removed and then Municipal (C, Q) then
               declare
                  QL : Hood.City.Lot_Rec renames C.Lots (C.Buildings (Q).Lot);
                  D : constant Long_Float := Dist (QL.CX, QL.CY, PX, PY);
               begin
                  if D < SD then
                     SD := D;
                     Station := Q;
                  end if;
               end;
            end if;
         end loop;
         if Station /= No_Id then
            Hood.Population.Walk.Door (S, C, Station, HX, HY);
         else
            HX := RX - 1.6;
            HY := RY - 1.6;
         end if;
         for P in Integer_32 range 0 .. S.Count - 1 loop
            if S.People (P).Kind = R_Firefighter and then S.People (P).Status = Active then
               Firemen := Firemen + 1;
            end if;
         end loop;
         while Firemen < 2 loop
            declare
               Before : constant Interfaces.Unsigned_32 := Hood.Random.State (Main);
            begin
               Hood.Population.Setup.Create (S, Main, R_Firefighter, HX, HY, Idx, Female => 0);
               --  Create draws straight from the generator; count them here
               --  (each draw adds 16#6D2B_79F5# to the state, whose inverse
               --  mod 2**32 is 16#DC58_AA5D#).
               S.Draws_This_Week := S.Draws_This_Week
                 + Integer_32 ((Hood.Random.State (Main) - Before) * 16#DC58_AA5D#);
            end;
            exit when Idx = No_Id;
            Firemen := Firemen + 1;
         end loop;
         Nearest (R_Police, 1);
         Nearest (R_Firefighter, 2);
         Nearest (R_Reporter, 1, Skip_Owner => True);
         for I in 1 .. NResp loop
            declare
               P : constant Integer_32 := Resp (I);
               J : constant Long_Float := Long_Float (I - 1);
               TX : constant Long_Float := PX + NY * (J - 1.0) * 1.4 + NX * 0.55;
               TY : constant Long_Float := PY - NX * (J - 1.0) * 1.4 + NY * 0.55;
            begin
               K := New_Slot (S);
               if K /= 0 then
                  S.Incidents (K) :=
                    (Used => True, Kind => I_Response, Person => P, Building => B, Fatal => False, Week => S.Week,
                     Start => Start, Until_M => Start + Secs (300.0), Arrived => 0, Stage => 0,
                     Role_Of => (case S.People (P).Kind is when R_Firefighter => 1, when R_Reporter => 2, when others => 0),
                     Gang => 0, Perp => No_Id, AX => TX, AY => TY,
                     BX => (if S.People (P).Kind = R_Firefighter then HX else S.People (P).X),
                     BY => (if S.People (P).Kind = R_Firefighter then HY else S.People (P).Y),
                     EX => 0.0, EY => 0.0, Resume => False);
                  S.People (P).Response := Integer_32 (K);
                  Hood.Population.Walk.Clear_Destination (S, P);
                  Hood.Population.Transport.Set_Destination (S, C, P, TX, TY);
               end if;
            end;
         end loop;
      end;
      for G in Gang_Id loop
         if S.Gangs (G).Player then
            Player := G;
         end if;
      end loop;
      Report (S, Player, ((if Fire then M_Fire else M_Blast), B, 0, 0, 0));
      Effect (S, (if Fire then E_Fire else E_Explosion), No_Id, No_Id, PX, PY, B);
   end Start_Emergency;

   --  escapeSample: where the fleeing man is at a minute, and whether done.
   procedure Sample (I : Incident_Rec; Minute : Long_Float; X, Y : out Long_Float; Finished : out Boolean) is
      T : constant Long_Float := (Minute - I.Start) / Minutes_Per_Second;
      Leg : constant Boolean := T < Door_Exit;
      FX : constant Long_Float := (if Leg then I.AX else I.BX);
      FY : constant Long_Float := (if Leg then I.AY else I.BY);
      TX : constant Long_Float := (if Leg then I.BX else I.EX);
      TY : constant Long_Float := (if Leg then I.BY else I.EY);
      F : constant Long_Float :=
        Max (0.0, Min (1.0, (if Leg then T / Door_Exit else (T - Door_Exit) / (Flee - Door_Exit))));
   begin
      X := FX + (TX - FX) * F;
      Y := FY + (TY - FY) * F;
      Finished := T >= Flee + (if I.Fatal then Death else 0.0);
   end Sample;

   procedure Finish_Escape
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry; P : Integer_32)
   is
      K : constant Integer_32 := S.People (P).Escape;
      I : Incident_Rec;
   begin
      if K = No_Id then
         return;
      end if;
      I := S.Incidents (Integer (K));
      S.People (P).Building := No_Id;
      if S.Extra (I.Building).Fire_Week = S.Week then
         if I.Fatal then
            S.Extra (I.Building).Fire_Dead := S.Extra (I.Building).Fire_Dead + 1;
         else
            S.Extra (I.Building).Fire_Injured := S.Extra (I.Building).Fire_Injured + 1;
         end if;
      end if;
      if I.Fatal then
         Hood.Population.Law.Kill_Person (S, C, P, D_Fire, I.Gang);
         if I.Gang /= 0 and then I.Perp /= No_Id then
            Hood.Population.Law.Record_Crime
              (S, C, Main, I.Gang, I.Perp, C_Kill, S.People (P).X, S.People (P).Y,
               Building => I.Building, Victim => P, Severity => 10);
         end if;
         Report (S, 0, (M_Died_Escaping, P, I.Building, 0, 0));
      else
         S.Incidents (Integer (K)).Used := False;
         S.People (P).Escape := No_Id;
      end if;
   end Finish_Escape;

   procedure Tick
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry)
   is
      Now : constant Long_Float := Long_Float (S.Minute);
      X, Y : Long_Float;
      Finished : Boolean;
      K : Integer_32;
   begin
      for P in Integer_32 range 0 .. S.Count - 1 loop
         K := S.People (P).Shock;
         if K /= No_Id then
            declare
               I : Incident_Rec renames S.Incidents (Integer (K));
            begin
               if I.Week /= S.Week or else S.People (P).Status /= Active or else Now >= I.Until_M then
                  I.Used := False;
                  S.People (P).Shock := No_Id;
                  if S.People (P).Status = Active and then I.Resume and then S.People (P).SO = SO_None
                    and then S.People (P).Order = No_Id
                  then
                     Hood.Population.Transport.Set_Destination (S, C, P, I.BX, I.BY);
                  end if;
               elsif Now >= I.Start then
                  S.People (P).X := I.AX;
                  S.People (P).Y := I.AY;
                  Hood.Population.Walk.Clear_Destination (S, P);
               end if;
            end;
         end if;
         K := S.People (P).Escape;
         if K /= No_Id and then S.Incidents (Integer (K)).Week = S.Week and then S.People (P).Status = Active then
            Sample (S.Incidents (Integer (K)), Now, X, Y, Finished);
            S.People (P).X := X;
            S.People (P).Y := Y;
            Hood.Population.Walk.Clear_Destination (S, P);
            if Finished then
               Finish_Escape (S, C, Main, P);
            end if;
         end if;
         K := S.People (P).Response;
         if K /= No_Id then
            declare
               I : Incident_Rec renames S.Incidents (Integer (K));
            begin
               if I.Week /= S.Week or else S.People (P).Status /= Active or else S.People (P).SO /= SO_None
                 or else S.People (P).Order /= No_Id
               then
                  if S.People (P).Status = Active and then S.People (P).SO = SO_None and then S.People (P).Order = No_Id then
                     Hood.Population.Transport.Set_Destination (S, C, P, I.BX, I.BY);
                  end if;
                  I.Used := False;
                  S.People (P).Response := No_Id;
               elsif Now >= I.Start then
                  if I.Stage = 1 then
                     if Now - Long_Float (I.Arrived) >= Secs (53.0) then
                        I.Stage := 2;
                        Hood.Population.Transport.Set_Destination (S, C, P, I.BX, I.BY);
                     end if;
                  elsif S.People (P).Walking and then Now > I.Start
                    and then Hood.Population.Transport.Step_Person
                      (S, C, P, Traffic => True, Minutes => Long_Float'Min (1.0, Now - I.Start))
                  then
                     if I.Stage = 2 then
                        I.Used := False;
                        S.People (P).Response := No_Id;
                     else
                        I.Stage := 1;
                        I.Arrived := S.Minute;
                     end if;
                  end if;
                  if S.People (P).Response /= No_Id and then Now > I.Until_M then
                     I.Used := False;
                     S.People (P).Response := No_Id;
                     Hood.Population.Transport.Set_Destination (S, C, P, I.BX, I.BY);
                  end if;
               end if;
            end;
         end if;
      end loop;
   end Tick;

   procedure Settle_Escapes
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry)
   is
      K : Integer_32;
   begin
      for P in Integer_32 range 0 .. S.Count - 1 loop
         K := S.People (P).Escape;
         if K /= No_Id and then S.Incidents (Integer (K)).Week = S.Week and then S.People (P).Status = Active then
            S.People (P).X := S.Incidents (Integer (K)).EX;
            S.People (P).Y := S.Incidents (Integer (K)).EY;
            Finish_Escape (S, C, Main, P);
         end if;
      end loop;
      for P in Integer_32 range 0 .. S.Count - 1 loop
         S.People (P).Escape := No_Id;
         S.People (P).Shock := No_Id;
         S.People (P).Response := No_Id;
      end loop;
      for I in S.Incidents'Range loop
         S.Incidents (I).Used := False;
      end loop;
   end Settle_Escapes;

end Hood.Population.Damage;
