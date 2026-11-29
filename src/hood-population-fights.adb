with Hood.Floats;
with Hood.Tables;
with Hood.Population.Kit;
with Hood.Population.Law;
with Hood.Population.Fbi;
with Hood.Population.Crews;
with Hood.Population.Orders;
with Hood.Population.Walk;
with Hood.Population.Roads;
with Hood.Population.Transport;

package body Hood.Population.Fights is

   use Hood.Floats;
   use Hood.Population.Kit;
   use type Hood.City.Block_Use;

   function Line (K : Line_Kind; A, B, C, D : Integer_32 := 0) return Line_Rec is (K, A, B, C, D);

   Cell_M             : constant Long_Float := 54.0 / 5.0;  --  fireRoll.ts: a fifth of a block
   Unarmed_Range      : constant Long_Float := 2.0;         --  weapons.ts UNARMED
   Unarmed_Damage     : constant Long_Float := 10.0;
   Unarmed_Accuracy   : constant Long_Float := 0.65;
   Under_Fire_Minutes : constant := 30;                     --  combat.ts:70
   Contact_Distance   : constant Long_Float := 0.9 * 1.3;   --  execution.ts:1232
   Close_Combat_Quiet : constant := 20;                     --  street.ts CLOSE_COMBAT_QUIET
   Close_Combat_Stamina : constant := 15;                   --  closeCombat.ts
   Melee_Hit          : constant := 52;                     --  Hit Table rows 4-6, range 0
   Break_In_Metres    : constant Long_Float := 8.0;         --  officeDefence.ts
   Tail_Range         : constant Long_Float := 18.0;        --  streetPursuit.ts
   Arrest_Reach       : constant Long_Float := 26.0;        --  combat.ts:243
   Lane_Slack         : constant Long_Float := 3.0;         --  ambush.ts LANE_SLACK
   Grid_Cell          : constant Long_Float := 54.0;        --  combat.ts CELLSIZE

   function Now (S : Population_State) return Integer_32 is (Abs_Minute (S));

   function Escaping (S : Population_State; P : Integer_32) return Boolean is
     (S.People (P).Escape /= No_Id
      and then S.Incidents (Integer (S.People (P).Escape)).Week = S.Week);
   --  p.burningEscape?.week === w.week

   function Gang_Of (S : Population_State; P : Integer_32) return Gang_Ref is (S.People (P).Gang);

   ---------------------------------------------------------------------
   --  Offices broken into (officeDefence.ts)
   ---------------------------------------------------------------------

   function Is_Gang_Office (S : Population_State; C : Hood.City.City_State; B : Integer_32; G : Gang_Ref)
     return Boolean is
     (B /= No_Id and then Live (C, B) and then G /= 0 and then S.Extra (B).Owner_Gang = G
      and then (S.Extra (B).Is_HQ or else C.Buildings (B).Kind_Of = Hood.Tables.T_Office)
      and then S.Extra (B).State /= B_Destroyed);

   function Pool_Hood_Inside
     (S : Population_State; C : Hood.City.City_State; P : Integer_32; Office : Integer_32 := No_Id) return Boolean
   is
      Q : Person_Rec renames S.People (P);
   begin
      if Q.Status /= Active or else Q.Kind /= R_Hood or else Q.Gang = 0 or else Q.Team /= No_Id then
         return False;
      end if;
      if Q.Building = No_Id or else Q.Walking or else Q.SO /= SO_None or else Q.Order /= No_Id then
         return False;
      end if;
      return Is_Gang_Office (S, C, Q.Building, Q.Gang) and then (Office = No_Id or else Office = Q.Building);
   end Pool_Hood_Inside;

   Max_Attacked : constant := 16;   --  proposed
   Max_Intruders : constant := 32;  --  proposed
   Att_Count : Integer;
   Att_Office : array (1 .. Max_Attacked) of Integer_32;
   Att_Men_Count : array (1 .. Max_Attacked) of Integer;
   Att_Men : array (1 .. Max_Attacked, 1 .. Max_Intruders) of Integer_32;
   Ord_By_Id : array (1 .. Max_Orders) of Integer_32;

   procedure Find_Attacks (S : Population_State; C : Hood.City.City_State) is
      N : Integer := 0;
      Office, Victim, P, V, Slot : Integer_32;
      DX, DY : Long_Float;
      Listed : Boolean;
   begin
      Att_Count := 0;
      --  Object.values (w.orders): in order of their numbers.
      for O in S.Orders'Range loop
         if S.Orders (O).Gang /= 0 and then S.Orders (O).State = Executing
           and then S.Orders (O).Kind in O_Raid | O_Smash_Up | O_Torch | O_Bomb | O_Kill | O_Kidnap | O_Assault
         then
            V := O;
            declare
               J : Integer := N;
            begin
               while J >= 1 and then S.Orders (Ord_By_Id (J)).Id > S.Orders (V).Id loop
                  Ord_By_Id (J + 1) := Ord_By_Id (J);
                  J := J - 1;
               end loop;
               Ord_By_Id (J + 1) := V;
               N := N + 1;
            end;
         end if;
      end loop;
      for K in 1 .. N loop
         declare
            O : Order_Rec renames S.Orders (Ord_By_Id (K));
         begin
            Office := No_Id;
            if O.Cursor < O.Target_Count then
               Office := O.Targets (Integer (O.Cursor) + 1);
            elsif O.Target_Count > 0 then
               Office := O.Targets (1);
            end if;
            if (Office = No_Id or else not Live (C, Office)) and then O.Target_Person /= No_Id then
               Victim := O.Target_Person;
               Office := S.People (Victim).Building;
            end if;
            if Office /= No_Id and then Is_Gang_Office (S, C, Office, S.Extra (Office).Owner_Gang)
              and then S.Extra (Office).Owner_Gang /= O.Gang
            then
               Walk.Door (S, C, Office, DX, DY);
               for A in 1 .. Integer (O.Assigned_Count) loop
                  P := O.Assigned (A);
                  if P /= No_Id and then S.People (P).Status = Active and then not S.People (P).In_Vehicle
                    and then S.People (P).Gang /= S.Extra (Office).Owner_Gang
                    and then Dist (S.People (P).X, S.People (P).Y, DX, DY) <= Break_In_Metres
                  then
                     Slot := 0;
                     for J in 1 .. Att_Count loop
                        if Att_Office (J) = Office then
                           Slot := Integer_32 (J);
                        end if;
                     end loop;
                     if Slot = 0 and then Att_Count < Max_Attacked then
                        Att_Count := Att_Count + 1;
                        Att_Office (Att_Count) := Office;
                        Att_Men_Count (Att_Count) := 0;
                        Slot := Integer_32 (Att_Count);
                     end if;
                     if Slot /= 0 then
                        Listed := False;
                        for J in 1 .. Att_Men_Count (Integer (Slot)) loop
                           if Att_Men (Integer (Slot), J) = P then
                              Listed := True;
                           end if;
                        end loop;
                        if not Listed and then Att_Men_Count (Integer (Slot)) < Max_Intruders then
                           Att_Men_Count (Integer (Slot)) := Att_Men_Count (Integer (Slot)) + 1;
                           Att_Men (Integer (Slot), Att_Men_Count (Integer (Slot))) := P;
                        end if;
                     end if;
                  end if;
               end loop;
            end if;
         end;
      end loop;
   end Find_Attacks;
   --  officesUnderAttack: office -> the rival men breaking in, in the
   --  order the offices were first met.

   function Attacked (B : Integer_32) return Boolean is
     (for some J in 1 .. Att_Count => Att_Office (J) = B);

   function Armed_Pool_Defenders (S : Population_State; C : Hood.City.City_State; B : Integer_32) return Integer_32 is
      G : constant Gang_Ref := S.Extra (B).Owner_Gang;
      Men, Guns : Integer_32 := 0;
   begin
      if G = 0 then
         return 0;
      end if;
      for K in 1 .. Integer (S.Gangs (G).Pool_Count) loop
         if S.Gangs (G).Pool (K) /= No_Id and then Pool_Hood_Inside (S, C, S.Gangs (G).Pool (K), B) then
            Men := Men + 1;
         end if;
      end loop;
      for W in Firearm loop
         Guns := Guns + Integer_32'Max (0, S.Gangs (G).Arms (W));
      end loop;
      return Integer_32'Min (Men, Guns);
   end Armed_Pool_Defenders;
   --  The offices keep no stash of their own here: the gang's arms serve.

   ---------------------------------------------------------------------
   --  This minute's guns (weapons.ts allocateWeapons)
   ---------------------------------------------------------------------

   Loadout  : array (Integer_32 range 0 .. Max_People - 1) of Integer_32;
   Excluded : array (Integer_32 range 0 .. Max_People - 1) of Boolean;
   Loaded   : Boolean := False;

   function Weapon_Of (P : Integer_32) return Integer_32 is
     (if Loaded and then P in Loadout'Range then Loadout (P) else No_Weapon);

   function Reach (P : Integer_32) return Long_Float is
     (if Weapon_Of (P) /= No_Weapon then Weapon_Reach (Firearm'Val (Weapon_Of (P))) else Unarmed_Range);

   Cand  : array (1 .. Max_People) of Integer_32;
   Group : array (1 .. Max_People) of Integer_32;   --  crew slot, or Max_Crews + gang
   Members : array (1 .. Max_People) of Integer_32;

   procedure Allocate (S : Population_State; C : Hood.City.City_State) is
      N : Integer := 0;
      Slot : Integer_32;
      Skip : Boolean;
      Best_First : constant array (1 .. 5) of Firearm := [W_Twin_Pistols, W_Tommy, W_Rifle, W_Shotgun, W_Pistol];

      function Working (P : Integer_32) return Integer is
        (if S.People (P).Order /= No_Id or else S.People (P).SO /= SO_None then 1 else 0);

      function Before (A, B : Integer_32) return Boolean is
        (Working (A) > Working (B)
         or else (Working (A) = Working (B)
                  and then (S.People (A).Skills (Firearms) > S.People (B).Skills (Firearms)
                            or else (S.People (A).Skills (Firearms) = S.People (B).Skills (Firearms)
                                     and then S.People (A).Id < S.People (B).Id))));
   begin
      Find_Attacks (S, C);
      for P in Integer_32 range 0 .. S.Count - 1 loop
         Loadout (P) := No_Weapon;
         Excluded (P) := False;
      end loop;
      Loaded := True;
      for P in Integer_32 range 0 .. S.Count - 1 loop
         declare
            Q : Person_Rec renames S.People (P);
            G : constant Gang_Ref := Q.Gang;
         begin
            if Q.Status /= Active then
               null;
            elsif Q.Kind = R_Police then
               Loadout (P) := (if Stars (Q, Firearms) > 3.5 then Firearm'Pos (W_Tommy) else Firearm'Pos (W_Pistol));
            elsif Q.Kind = R_Fbi then
               Loadout (P) := Firearm'Pos (W_Tommy);
            elsif G /= 0 and then Q.Kind not in R_Accountant | R_Lawyer then
               Skip := False;
               Slot := No_Id;
               if Q.Team /= No_Id then
                  Slot := Hood.Population.Crews.Slot_Of (S, Q.Team);
                  if Slot = No_Id or else S.Crews (Slot).Gang /= G
                    or else (S.Crews (Slot).Lieutenant /= P
                             and then not (for some K in 1 .. Integer (S.Crews (Slot).Count) =>
                                             S.Crews (Slot).Members (K) = P))
                  then
                     Skip := True;
                  end if;
               elsif Q.Kind = R_Hood and then Q.Order = No_Id and then Q.SO = SO_None then
                  Skip := Q.Building = No_Id or else not Attacked (Q.Building);
               end if;
               if not Skip then
                  N := N + 1;
                  Cand (N) := P;
                  Group (N) := (if Q.Team /= No_Id then Slot else Integer_32 (Max_Crews) + Integer_32 (G));
               end if;
            end if;
         end;
      end loop;
      --  Each stock in turn: its men, busiest and best shots first, take
      --  its guns best first.
      for I in 1 .. N loop
         if Group (I) /= No_Id then
            declare
               Grp : constant Integer_32 := Group (I);
               M : Integer := 0;
               Stock : constant Weapon_Stock :=
                 (if Grp < Integer_32 (Max_Crews) then S.Crews (Grp).Arms
                  else S.Gangs (Gang_Id (Grp - Integer_32 (Max_Crews))).Arms);
               Next : Integer := 1;
            begin
               for J in I .. N loop
                  if Group (J) = Grp then
                     M := M + 1;
                     Members (M) := Cand (J);
                     Group (J) := No_Id;
                  end if;
               end loop;
               for J in 2 .. M loop
                  declare
                     V : constant Integer_32 := Members (J);
                     K : Integer := J - 1;
                  begin
                     while K >= 1 and then Before (V, Members (K)) loop
                        Members (K + 1) := Members (K);
                        K := K - 1;
                     end loop;
                     Members (K + 1) := V;
                  end;
               end loop;
               for W of Best_First loop
                  for K in 1 .. Integer'Max (0, Integer (Stock (W))) loop
                     exit when Next > M;
                     Loadout (Members (Next)) := Firearm'Pos (W);
                     Next := Next + 1;
                  end loop;
               end loop;
            end;
         end if;
      end loop;
   end Allocate;

   function Explicit_Task (S : Population_State; P : Integer_32) return Boolean is
     (S.People (P).SO /= SO_None
      or else (S.People (P).Order /= No_Id
               and then S.Orders (S.People (P).Order).Kind in O_Kill | O_Assault | O_Ambush));
   --  combat.ts hasExplicitTask (no priority orders here).

   procedure Capture_Exclusions (S : Population_State) is
   begin
      for P in Integer_32 range 0 .. S.Count - 1 loop
         Excluded (P) := Loadout (P) /= No_Weapon and then S.People (P).Kind = R_Hood
           and then S.People (P).Skills (Intelligence) < 5 and then Explicit_Task (S, P);
      end loop;
   end Capture_Exclusions;
   --  capturePeaceFireExclusions: only men holding a gun this minute.

   ---------------------------------------------------------------------
   --  The gunfire roll (fireRoll.ts)
   ---------------------------------------------------------------------

   type Hit_Row is array (0 .. 7) of Integer_32;
   Hit_Table : constant array (Firearm) of Hit_Row :=
     [W_Pistol       => [50, 21, 14, 11, 7, 0, 0, 0],
      W_Shotgun      => [52, 100, 52, 24, 20, 0, 0, 0],
      W_Rifle        => [34, 50, 50, 50, 24, 20, 17, 0],
      W_Tommy        => [12, 10, 9, 8, 6, 5, 4, 0],
      W_Twin_Pistols => [60, 45, 30, 26, 22, 20, 15, 0]];
   type Damage_Row is array (0 .. 63) of Integer_32;
   --  Wound classes, eight to a range cell; 0 past a row's end. Twin
   --  pistols use the pistol row.
   Damage_Table : constant array (Firearm) of Damage_Row :=
     [W_Pistol | W_Twin_Pistols =>
        [1, 1, 2, 2, 3, 3, 4, 4, 1, 1, 2, 2, 3, 3, 4, 4, 1, 1, 2, 2, 3, 3, 3, 4, 1, 1, 1, 2, 2, 3, 3, 4,
         1, 1, 1, 1, 2, 2, 3, 4, others => 0],
      W_Tommy =>
        [2, 3, 3, 3, 3, 3, 4, 4, 1, 2, 2, 3, 3, 4, 4, 4, 1, 2, 2, 3, 3, 3, 4, 4, 1, 1, 2, 2, 3, 3, 4, 4,
         1, 1, 2, 2, 3, 3, 3, 4, 1, 1, 1, 2, 2, 3, 3, 4, 1, 1, 1, 2, 2, 2, 3, 4, others => 0],
      W_Rifle =>
        [1, 2, 2, 3, 3, 3, 4, 4, 1, 2, 2, 3, 3, 3, 4, 4, 1, 2, 2, 3, 3, 3, 4, 4, 1, 1, 2, 2, 3, 3, 4, 4,
         1, 1, 2, 2, 3, 3, 3, 4, 1, 1, 2, 2, 3, 3, 3, 4, 1, 1, 2, 2, 2, 3, 3, 4, others => 0],
      W_Shotgun =>
        [2, 3, 3, 3, 4, 4, 4, 4, 2, 2, 3, 3, 3, 4, 4, 4, 1, 2, 2, 3, 3, 3, 4, 4, 1, 1, 1, 2, 2, 3, 3, 4,
         1, 1, 1, 2, 2, 3, 3, 4, others => 0]];

   function Tier (Stars_V : Long_Float) return Integer_32 is (Skill_Byte (Stars_V) / 8 + 1);

   function Dodger (R : Role) return Boolean is
     (R in R_Boss | R_Lieutenant | R_Hood | R_Owner | R_Police | R_Fbi | R_Police_Chief | R_Fbi_Head);

   --  The mean chance over the forty morale draws (and a civilian's 1..4).
   function Opposed_Odds (Atk : Integer_32; Defender : Person_Rec; Base : Integer_32) return Long_Float is
      Hit : Long_Float := 0.0;
      Chance_I : Integer_32;
      Lo, Hi : Integer_32;
   begin
      if Dodger (Defender.Kind) then
         Lo := Tier (Stars (Defender, Stealth));
         Hi := Lo;
      else
         Lo := 1;
         Hi := 4;
      end if;
      for Def in Lo .. Hi loop
         for M in Integer_32 range 0 .. 39 loop
            Chance_I := Trunc_Int (Long_Float (Atk * (M + 80) * Base) / Long_Float (100 * Def));
            Hit := Hit + Long_Float (Integer_32'Max (0, Integer_32'Min (100, Chance_I - 1))) / 100.0;
         end loop;
      end loop;
      return Hit / Long_Float (40 * (Hi - Lo + 1));
   end Opposed_Odds;

   function Pow (X : Long_Float; N : Integer_32) return Long_Float is
      R : Long_Float := 1.0;
   begin
      for K in 1 .. N loop
         R := R * X;
      end loop;
      return R;
   end Pow;
   --  x ** n by multiplication (no run-time exponent routine in the wasm
   --  build); JavaScript's ** may differ in the last bit (unproven).

   procedure Fire_Roll
     (S : in out Population_State; Main : in out Hood.Random.Mulberry; A, B : Integer_32;
      W : Integer_32; Metres : Long_Float; Shots : Integer_32; Hit, Kills : out Boolean)
   is
      Gun : constant Firearm := Firearm'Val (W);
      Band : constant Integer_32 := Floor_Int (Metres / Cell_M);
      Base : constant Integer_32 := (if Band in 0 .. 7 then Hit_Table (Gun) (Integer (Band)) else 0);
      P_Hit, P_Kill, Any_Hit, Any_Kill : Long_Float;
      Lethal : Integer_32 := 0;
   begin
      if Base = 0 then
         P_Hit := 0.0;
         P_Kill := 0.0;
      else
         P_Hit := Opposed_Odds (Tier (Stars (S.People (A), Firearms)), S.People (B), Base);
         for K in 0 .. 7 loop
            if Damage_Table (Gun) (Integer (Band) * 8 + K) >= 3 then
               Lethal := Lethal + 1;
            end if;
         end loop;
         P_Kill := Long_Float (Lethal) / 8.0;
         if Shots /= 1 then
            Any_Hit := 1.0 - Pow (1.0 - P_Hit, Shots);
            Any_Kill := 1.0 - Pow (1.0 - P_Hit * P_Kill, Shots);
            P_Kill := (if Any_Hit > 0.0 then Any_Kill / Any_Hit else 0.0);
            P_Hit := Any_Hit;
         end if;
      end if;
      Chance_F (S, Main, P_Hit, Hit);
      Kills := False;
      if Hit then
         Chance_F (S, Main, P_Kill, Kills);
      end if;
   end Fire_Roll;
   --  fireRoll.ts, the odds and the roll: a hit, then whether it kills.

   ---------------------------------------------------------------------
   --  Close combat with bare fists (closeCombat.ts, data/cart.ts)
   ---------------------------------------------------------------------
   --  The Standard rules turn every gunless Kill into an Assault, so only
   --  the fist attacks of Cart.txt are ever thrown here: 1, 2, 5, 9, 12,
   --  14 and 15. An entry: reaction, lost turns, damage.

   type Cart_Entry is record
      Reaction, Lost, Damage : Integer_32;
   end record;
   type Cart_List is array (1 .. 4) of Cart_Entry;
   type Cart_Attack is record
      Miss_Behind, Hit_Behind, Miss_Front, Hit_Front : Cart_List;
      N_MB, N_HB, N_MF, N_HF : Integer_32;
   end record;
   Z : constant Cart_Entry := (0, 0, 0);
   function E (R, L, D : Integer_32) return Cart_Entry is (R, L, D);
   pragma Inline (E);

   function Cart (Attack : Integer_32) return Cart_Attack is
     (case Attack is
         when 1 => (Miss_Behind => [E (7, 0, 0), E (1, 0, 0), E (2, 0, 0), Z],
                    Hit_Behind => [E (1, 1, 1), E (3, 1, 1), E (4, 1, 1), Z],
                    Miss_Front => [E (7, 0, 0), E (0, 0, 0), E (2, 0, 0), Z],
                    Hit_Front => [E (0, 1, 1), E (3, 1, 1), E (5, 1, 1), Z],
                    N_MB => 3, N_HB => 3, N_MF => 3, N_HF => 3),
         when 2 => (Miss_Behind => [E (7, 0, 0), E (1, 0, 0), E (2, 0, 0), Z],
                    Hit_Behind => [E (1, 1, 1), E (3, 1, 1), E (4, 1, 1), Z],
                    Miss_Front => [E (7, 0, 0), E (0, 0, 0), E (2, 0, 0), Z],
                    Hit_Front => [E (0, 1, 1), E (3, 1, 1), E (5, 1, 1), Z],
                    N_MB => 3, N_HB => 3, N_MF => 3, N_HF => 3),
         when 5 => (Miss_Behind => [E (7, 0, 0), E (0, 0, 0), E (2, 0, 0), Z],
                    Hit_Behind => [E (0, 1, 1), E (3, 1, 1), E (4, 1, 1), Z],
                    Miss_Front => [E (7, 0, 0), E (1, 0, 0), E (2, 0, 0), Z],
                    Hit_Front => [E (1, 1, 1), E (3, 1, 1), E (4, 1, 1), E (5, 1, 1)],
                    N_MB => 3, N_HB => 3, N_MF => 3, N_HF => 4),
         when 9 => (Miss_Behind => [E (7, 0, 0), E (8, 0, 0), E (10, 0, 0), Z],
                    Hit_Behind => [E (8, 1, 1), E (9, 1, 1), Z, Z],
                    Miss_Front => [E (7, 0, 0), E (8, 0, 0), E (10, 0, 0), Z],
                    Hit_Front => [E (8, 1, 1), E (9, 1, 1), Z, Z],
                    N_MB => 3, N_HB => 2, N_MF => 3, N_HF => 2),
         when 12 => (Miss_Behind => [E (7, 0, 0), E (8, 0, 0), E (10, 0, 0), Z],
                     Hit_Behind => [E (9, 1, 5), Z, Z, Z],
                     Miss_Front => [E (7, 0, 0), E (8, 0, 0), E (10, 0, 0), Z],
                     Hit_Front => [E (9, 1, 5), Z, Z, Z],
                     N_MB => 3, N_HB => 1, N_MF => 3, N_HF => 1),
         when 14 => (Miss_Behind => [E (7, 0, 0), E (11, 0, 0), E (12, 0, 0), Z],
                     Hit_Behind => [E (7, 1, 1), E (6, 1, 1), Z, Z],
                     Miss_Front => [E (7, 0, 0), E (11, 0, 0), E (12, 0, 0), Z],
                     Hit_Front => [E (7, 1, 1), E (6, 1, 1), Z, Z],
                     N_MB => 3, N_HB => 2, N_MF => 3, N_HF => 2),
         when others => (Miss_Behind => [E (7, 0, 0), E (11, 0, 0), E (12, 0, 0), Z],
                         Hit_Behind => [E (7, 1, 5), E (6, 1, 5), Z, Z],
                         Miss_Front => [E (7, 0, 0), E (11, 0, 0), E (12, 0, 0), Z],
                         Hit_Front => [E (7, 1, 5), E (6, 1, 5), Z, Z],
                         N_MB => 3, N_HB => 2, N_MF => 3, N_HF => 2));   --  15

   type Blow_Rec is record
      Hit, Exhausted : Boolean := False;
      Posture : Posture_Kind := Standing;
      Attack, Reaction : Integer_32 := 0;
   end record;

   procedure Close_Blow
     (S : in out Population_State; Main : in out Hood.Random.Mulberry; A, V : Integer_32; Result : out Blow_Rec)
   is
      Q : Person_Rec renames S.People (V);
      Front : Boolean;
      Coin, Hit, Coup : Boolean;
      Band, Attack, Pick_I, Stamina, Loss : Integer_32;
      Ent : Cart_Entry;
      Tab : Cart_Attack;
      W : constant Integer_32 := Weapon_Of (A);
   begin
      if not Q.CC_On then
         Q.CC_On := True;
         Q.CC_Posture := Standing;
         Q.CC_Turns := 0;
         Q.CC_Stamina := -1;
         Q.CC_Blow := False;
      end if;
      Front := Q.CC_Blow;
      case Q.CC_Posture is
         when Down => Band := 3;
         when Kneeling =>
            Chance_F (S, Main, 0.5, Coin);
            Band := (if Coin then 2 else 1);
         when Standing =>
            Chance_F (S, Main, 0.5, Coin);
            Band := (if Coin then 1 else 0);
      end case;
      Chance_F (S, Main, Opposed_Odds (Tier (Stars (S.People (A), Fists)), Q, Melee_Hit), Hit);
      Coup := Hit and then Q.CC_Posture /= Standing
        and then (W = Firearm'Pos (W_Pistol) or else W = Firearm'Pos (W_Twin_Pistols));
      case Band is
         when 0 =>
            Chance_F (S, Main, 0.5, Coin);
            Attack := (if Coin then 2 else 1);
         when 1 => Attack := 5;
         when 2 =>
            Chance_F (S, Main, 0.5, Coin);
            Attack := (if Coin and then Coup then 12 else 9);
         when others =>
            Chance_F (S, Main, 0.5, Coin);
            Attack := (if Coin and then Coup then 15 else 14);
      end case;
      Tab := Cart (Attack);
      declare
         N : constant Integer_32 :=
           (if Hit then (if Front then Tab.N_HF else Tab.N_HB) else (if Front then Tab.N_MF else Tab.N_MB));
      begin
         Int (S, Main, 0, N - 1, Pick_I);
         Pick_I := Integer_32'Max (0, Integer_32'Min (N - 1, Pick_I)) + 1;
         Ent := (if Hit then (if Front then Tab.Hit_Front (Integer (Pick_I)) else Tab.Hit_Behind (Integer (Pick_I)))
                 else (if Front then Tab.Miss_Front (Integer (Pick_I)) else Tab.Miss_Behind (Integer (Pick_I))));
      end;
      case Ent.Reaction is
         when 3 | 8 | 11 => Q.CC_Posture := Kneeling;
         when 4 | 5 | 9 => Q.CC_Posture := Down;
         when 6 | 7 => null;
         when others => Q.CC_Posture := Standing;
      end case;
      Stamina := (if Q.CC_Stamina < 0 then Close_Combat_Stamina else Q.CC_Stamina);
      if Hit then
         Q.CC_Turns := Q.CC_Turns + Ent.Lost;
         Loss := 0;
         if Ent.Damage > 0 then
            Int (S, Main, 1, Ent.Damage, Loss);
         end if;
         Stamina := Integer_32'Max (0, Stamina - Loss);
         Q.CC_Stamina := Stamina;
      end if;
      --  The Standard rules: close combat never kills (meleeKills false).
      Q.CC_Blow := True;
      Q.CC_Minute := S.Minute;
      Q.CC_Week := S.Week;
      Result := (Hit => Hit, Exhausted => Stamina = 0, Posture => Q.CC_Posture,
                 Attack => Attack, Reaction => Ent.Reaction);
      Effect (S, E_Blow, A, V, S.People (A).X, S.People (A).Y,
              Attack + 16 * Ent.Reaction + (if Hit then 1000 else 0));
   end Close_Blow;
   --  closeCombatBlow with the fist.

   function Spend_Lost_Turn (S : in out Population_State; P : Integer_32) return Boolean is
   begin
      if not S.People (P).CC_On or else S.People (P).CC_Turns <= 0 then
         return False;
      end if;
      S.People (P).CC_Turns := S.People (P).CC_Turns - 1;
      return True;
   end Spend_Lost_Turn;

   procedure End_Close_Combat (S : in out Population_State; P : Integer_32) is
   begin
      S.People (P).CC_On := False;
      S.People (P).CC_Blow := False;
      S.People (P).CC_Turns := 0;
      S.People (P).CC_Stamina := -1;
      S.People (P).CC_Posture := Standing;
   end End_Close_Combat;

   function Fights_Back (R : Role) return Boolean is
     (R in R_Boss | R_Lieutenant | R_Hood | R_Police | R_Fbi | R_Police_Chief | R_Fbi_Head);

   procedure Fist_Exchange
     (S : in out Population_State; Main : in out Hood.Random.Mulberry; P, T : Integer_32;
      Got : out Boolean; Blow : out Blow_Rec)
   is
      Answer : Blow_Rec;
   begin
      Blow := (others => <>);
      Got := False;
      if Spend_Lost_Turn (S, P) then
         return;
      end if;
      Got := True;
      Close_Blow (S, Main, P, T, Blow);
      if not Fights_Back (S.People (T).Kind) or else S.People (T).CC_Posture /= Standing then
         return;
      end if;
      if Spend_Lost_Turn (S, T) then
         return;
      end if;
      Close_Blow (S, Main, T, P, Answer);
   end Fist_Exchange;
   --  street.ts exchange: his blow unless he loses the turn, then the
   --  victim's answer if he is on his feet and can give one.

   ---------------------------------------------------------------------
   --  An attack (combat.ts exchange)
   ---------------------------------------------------------------------

   procedure Exchange
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry;
      A, B : Integer_32; Shots : Integer_32 := 1)
   is
      W : constant Integer_32 := Weapon_Of (A);
      G : constant Gang_Ref := Gang_Of (S, A);
      BG : constant Gang_Ref := Gang_Of (S, B);
      Hit, Kills : Boolean := False;
      Roll : Long_Float;
      Told : constant Gang_Ref :=
        (if G /= 0 and then S.Gangs (G).Player then G elsif BG /= 0 and then S.Gangs (BG).Player then BG else 0);
   begin
      if W /= No_Weapon then
         Fire_Roll (S, Main, A, B, W, Dist (S.People (A).X, S.People (A).Y, S.People (B).X, S.People (B).Y),
                    Shots, Hit, Kills);
      else
         Chance_F (S, Main,
                   Min (0.9, Unarmed_Accuracy * (0.45 + Stars (S.People (A), Fists) * 0.14)
                          * (1.0 - (Stars (S.People (B), Stealth) - 0.5) * 0.07)),
                   Hit);
      end if;
      Effect (S, (if Hit then E_Hit else E_Shot), A, B, S.People (A).X, S.People (A).Y, W);
      S.People (B).Fire_Until := Now (S) + Under_Fire_Minutes;
      S.People (B).Fire_By := A;
      if Hit then
         if W /= No_Weapon then
            if Kills then
               S.People (B).HP := 0.0;
            end if;
         else
            Range_F (S, Main, 0.7, 1.25, Roll);
            S.People (B).HP := S.People (B).HP - Unarmed_Damage * Roll;
         end if;
         if S.People (B).HP <= 0.0 then
            Hood.Population.Law.Kill_Person
              (S, C, B, (if W /= No_Weapon then D_Shot_In_Street else D_Beaten_By), G);
            Hood.Population.Orders.Complete_Ambush (S, C, A, B);
            if G /= 0 then
               Hood.Population.Law.Record_Crime
                 (S, C, Main, G, A, (if W /= No_Weapon then C_Shootout else C_Kill),
                  S.People (B).X, S.People (B).Y, Victim => B, Severity => 9);
            end if;
            Report (S, Told, Line (M_Shot_Dead, B, A));
         elsif W /= No_Weapon then
            Report (S, Told, Line (M_Wounded, B, A));
         else
            Report (S, Told, Line (M_Blow_Landed, A, B, Posture_Kind'Pos (Standing)));
         end if;
      elsif G /= 0 then
         Hood.Population.Law.Record_Crime
           (S, C, Main, G, A, (if W /= No_Weapon then C_Shootout else C_Assault),
            S.People (A).X, S.People (A).Y, Severity => 4);
      end if;
   end Exchange;

   procedure Keep_Contact_Distance (S : in out Population_State; A, Target : Integer_32) is
      Cos_Of : constant array (Integer_32 range 0 .. 7) of Long_Float :=
        [1.0, 0.7071067811865476, 6.123233995736766e-17, -0.7071067811865475,
         -1.0, -0.7071067811865477, -1.8369701987210297e-16, 0.7071067811865474];
      Sin_Of : constant array (Integer_32 range 0 .. 7) of Long_Float :=
        [0.0, 0.7071067811865475, 1.0, 0.7071067811865476,
         1.2246467991473532e-16, -0.7071067811865475, -1.0, -0.7071067811865477];
      T : Person_Rec renames S.People (Target);
      DX, DY, D, CX, CY : Long_Float;
   begin
      if T.In_Vehicle or else A = Target or else S.People (A).In_Vehicle then
         return;
      end if;
      DX := S.People (A).X - T.X;
      DY := S.People (A).Y - T.Y;
      D := Hypot (DX, DY);
      if D >= Contact_Distance - 0.1 then
         return;
      end if;
      if D > 1.0E-3 then
         CX := DX / D;   --  cos (atan2 (dy, dx)), sin likewise
         CY := DY / D;
      else
         CX := Cos_Of (S.People (A).Id mod 8);
         CY := Sin_Of (S.People (A).Id mod 8);
      end if;
      S.People (A).X := T.X + CX * Contact_Distance;
      S.People (A).Y := T.Y + CY * Contact_Distance;
   end Keep_Contact_Distance;
   --  execution.ts keepContactDistance: a man too close stands back to
   --  arm's length.

   ---------------------------------------------------------------------
   --  Street orders (street.ts tickStreetOrders, streetPursuit.ts)
   ---------------------------------------------------------------------

   function Street_Range (S : Population_State; P : Integer_32) return Long_Float is
     (case S.People (P).SO is
         when SO_Tail => Tail_Range,
         when SO_Assault => Unarmed_Range,
         when others => Reach (P));

   function Replan_Metres return Long_Float is (Max (1.5, Walk.Walk_Speed * 2.0));
   --  streetPursuit.ts PURSUIT_REPLAN_M

   --  prepareStreetPursuit: True when the target is in reach. A moving
   --  target is re-planned from where the man stands (the next-waypoint
   --  splice is not kept, proposed).
   function Pursue (S : in out Population_State; C : Hood.City.City_State; P, T : Integer_32; R : Long_Float)
     return Boolean
   is
      TX : constant Long_Float := S.People (T).X;
      TY : constant Long_Float := S.People (T).Y;
      In_Reach : constant Boolean := Dist (S.People (P).X, S.People (P).Y, TX, TY) <= R;
      RX, RY : Long_Float;
      Out_Of_Car : Boolean := False;
   begin
      if S.People (P).In_Vehicle then
         if In_Reach and then R = Unarmed_Range then
            Out_Of_Car := True;
         else
            Roads.Road_Position (TX, TY, RX, RY);
            Out_Of_Car :=
              (not In_Reach and then Dist (S.People (P).X, S.People (P).Y, RX, RY) < 0.5)
              or else (R = Unarmed_Range and then not S.People (P).Walking
                       and then Dist (S.People (P).X, S.People (P).Y, RX, RY) < Replan_Metres);
         end if;
         if Out_Of_Car then
            Transport.Alight (S, C, P);
            Walk.Clear_Destination (S, P);
         end if;
      end if;
      if In_Reach then
         Walk.Clear_Destination (S, P);
         return True;
      end if;
      if not S.People (P).Walking then
         Transport.Set_Destination (S, C, P, TX, TY);
         S.People (P).SO_X := TX;
         S.People (P).SO_Y := TY;
         S.People (P).SO_Has_Pos := True;
      elsif S.People (P).SO_Has_Pos
        and then Dist (S.People (P).SO_X, S.People (P).SO_Y, TX, TY) > Replan_Metres
      then
         Transport.Set_Destination (S, C, P, TX, TY);
         S.People (P).SO_X := TX;
         S.People (P).SO_Y := TY;
      elsif not S.People (P).SO_Has_Pos then
         S.People (P).SO_X := TX;
         S.People (P).SO_Y := TY;
         S.People (P).SO_Has_Pos := True;
      end if;
      return False;
   end Pursue;

   procedure Stop_Order (S : in out Population_State; P : Integer_32) is
   begin
      S.People (P).SO := SO_None;
      S.People (P).SO_Target := No_Id;
      S.People (P).SO_Has_Pos := False;
      S.People (P).SO_Bureau := False;
   end Stop_Order;

   procedure Tick_Street
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry)
   is
      T : Integer_32;
      G : Gang_Ref;
      W : Integer_32;
      Hit, Kills, Got, Arrived : Boolean;
      B : Blow_Rec;
      pragma Unreferenced (Arrived);
   begin
      for P in Integer_32 range 0 .. S.Count - 1 loop
         --  A fight gone quiet is over; a beaten man gets back on his feet.
         if S.People (P).CC_On and then S.People (P).CC_Blow
           and then (S.People (P).CC_Week /= S.Week or else S.Minute - S.People (P).CC_Minute > Close_Combat_Quiet)
         then
            End_Close_Combat (S, P);
         end if;
         if S.People (P).Status = Beaten and then S.People (P).Beaten_Until >= 0
           and then S.People (P).Beaten_Until <= Now (S)
         then
            S.People (P).Status := Active;
            S.People (P).Beaten_Until := -1;
         end if;
         if S.People (P).SO = SO_None or else S.People (P).Status /= Active or else Escaping (S, P) then
            goto Next;
         end if;
         G := S.People (P).Gang;

         if S.People (P).SO = SO_Go_To then
            if not S.People (P).SO_Has_Pos then
               Stop_Order (S, P);
               Walk.Clear_Destination (S, P);
               goto Next;
            end if;
            if not S.People (P).Walking then
               Transport.Set_Destination (S, C, P, S.People (P).SO_X, S.People (P).SO_Y);
            end if;
            if Transport.Step_Person (S, C, P, Traffic => True) then
               Stop_Order (S, P);
            end if;
            goto Next;
         end if;

         T := S.People (P).SO_Target;
         if T not in 0 .. S.Count - 1 or else S.People (T).Status not in Active | Beaten then
            Stop_Order (S, P);
            Walk.Clear_Destination (S, P);
            goto Next;
         end if;

         if not Pursue (S, C, P, T, Street_Range (S, P)) then
            Arrived := Transport.Step_Person (S, C, P, Traffic => True);
            if not Pursue (S, C, P, T, Street_Range (S, P)) then
               goto Next;
            end if;
         end if;
         if S.People (P).SO = SO_Tail then
            goto Next;
         end if;

         Walk.Clear_Destination (S, P);
         if G = 0 then
            Stop_Order (S, P);
            goto Next;
         end if;

         W := Weapon_Of (P);
         --  The Standard rules: a Kill without a gun becomes an Assault.
         if S.People (P).SO = SO_Kill and then W = No_Weapon and then Standard_Rules then
            S.People (P).SO := SO_Assault;
         end if;

         if S.People (P).SO = SO_Kill then
            Fire_Roll (S, Main, P, T, W, Dist (S.People (P).X, S.People (P).Y, S.People (T).X, S.People (T).Y),
                       Fire_Rate (W), Hit, Kills);
            Effect (S, (if Hit then E_Hit else E_Shot), P, T, S.People (P).X, S.People (P).Y, W);
            S.People (T).Fire_Until := Now (S) + Under_Fire_Minutes;
            if Hit then
               if Kills then
                  S.People (T).HP := 0.0;
               end if;
               if S.People (T).HP <= 0.0 then
                  Hood.Population.Law.Kill_Person (S, C, T, D_Shot_In_Street, G);
               end if;
               if not S.People (P).SO_Bureau and then S.People (T).Kind in R_Fbi | R_Fbi_Head then
                  Hood.Population.Law.Bureau_Violence (S, G, T);
                  S.People (P).SO_Bureau := True;
               end if;
               if S.People (T).HP <= 0.0 then
                  Hood.Population.Law.Record_Crime
                    (S, C, Main, G, P, C_Street_Kill, S.People (T).X, S.People (T).Y, Victim => T, Severity => 10);
                  Report (S, G, Line (M_Shot_Dead, T, P));
                  Stop_Order (S, P);
               else
                  Report (S, G, Line (M_Wounded, T, P));
               end if;
            else
               Hood.Population.Law.Record_Crime
                 (S, C, Main, G, P, C_Shootout, S.People (P).X, S.People (P).Y, Severity => 5);
               Report (S, G, Line (M_Missed, P, T, 0));
            end if;

         elsif S.People (P).SO = SO_Assault then
            Keep_Contact_Distance (S, P, T);
            Fist_Exchange (S, Main, P, T, Got, B);
            if not Got then
               null;
            elsif not B.Hit then
               Report (S, G, Line (M_Missed, P, T, 1));
            elsif B.Posture = Standing and then not B.Exhausted then
               Report (S, G, Line (M_Blow_Landed, P, T, Posture_Kind'Pos (B.Posture)));
            else
               S.People (T).HP := Max (5.0, S.People (T).HP);
               Hood.Population.Law.Knock_Down (S, T);
               Hood.Population.Law.Bureau_Violence (S, G, T);
               Hood.Population.Law.Record_Crime
                 (S, C, Main, G, P, C_Street_Assault, S.People (T).X, S.People (T).Y, Victim => T, Severity => 5);
               Report (S, G, Line (M_Beaten_Up, T, P));
               End_Close_Combat (S, P);
               Stop_Order (S, P);
            end if;
         end if;
         <<Next>>
      end loop;
   end Tick_Street;

   ---------------------------------------------------------------------
   --  Gunfights and arrests (combat.ts tickCombat, tickOfficeDefence)
   ---------------------------------------------------------------------

   function On_Street (P : Person_Rec) return Boolean is
     (P.Building = No_Id or else P.Walking or else P.SO /= SO_None or else P.Order /= No_Id
      or else P.Kind in R_Police | R_Fbi);
   --  ambush.ts isOnStreet

   function In_Ambush_Area (C : Hood.City.City_State; O : Order_Rec; X, Y : Long_Float) return Boolean is
      function Inside (PX, PY : Long_Float) return Boolean is
         B : constant Integer_32 := Block_At_Pos (C, PX, PY);
      begin
         if B = No_Id then
            return False;
         end if;
         for K in 1 .. Integer (O.Block_Count) loop
            if Root_Of (C, O.Blocks (K)) = B then
               return True;
            end if;
         end loop;
         for K in 1 .. Integer (O.Target_Count) loop
            if Live (C, O.Targets (K)) and then Root_Of (C, C.Buildings (O.Targets (K)).Block) = B then
               return True;
            end if;
         end loop;
         return False;
      end Inside;
   begin
      return Inside (X, Y) or else Inside (X + Lane_Slack, Y) or else Inside (X - Lane_Slack, Y)
        or else Inside (X, Y + Lane_Slack) or else Inside (X, Y - Lane_Slack);
   end In_Ambush_Area;

   function Valid_Ambush_Target
     (S : Population_State; C : Hood.City.City_State; O : Order_Rec; P : Integer_32) return Boolean is
     (P in 0 .. S.Count - 1 and then S.People (P).Status = Active and then not Escaping (S, P)
      and then On_Street (S.People (P)) and then S.People (P).Gang /= 0 and then S.People (P).Gang /= O.Gang
      and then In_Ambush_Area (C, O, S.People (P).X, S.People (P).Y));

   function Gang_Hostile (S : Population_State; C : Hood.City.City_State; A, B : Integer_32) return Boolean is
      GA : constant Gang_Ref := S.People (A).Gang;
      GB : constant Gang_Ref := S.People (B).Gang;
      O : constant Integer_32 := S.People (A).Order;
      Blk : Integer_32;
   begin
      if GA = 0 or else GB = 0 or else GA = GB then
         return False;
      end if;
      if O /= No_Id and then S.Orders (O).Kind = O_Ambush and then S.Orders (O).State = Waiting then
         return False;
      end if;
      case S.Gangs (GA).Offered (GB) is
         when War | Aggression => return True;
         when Ceasefire =>
            --  Only intruders on our own streets are fair game.
            Blk := Block_At_Pos (C, S.People (B).X, S.People (B).Y);
            return Blk /= No_Id and then Hood.Population.Law.Claims (S, C, GA, Blk);
         when others => return False;
      end case;
   end Gang_Hostile;

   function Peace_Fire (State : Unsigned_32; Week, Minute, Actor : Integer_32; P : Long_Float) return Boolean is
      K : Unsigned_32;
      function U (V : Integer_32) return Unsigned_32 is (Unsigned_32'Mod (V));
   begin
      if P <= 0.0 then
         return False;
      end if;
      K := State xor (U (Week) * 16#9E37_79B1#) xor (U (Minute) * 16#85EB_CA6B#) xor (U (Actor) * 16#C2B2_AE35#);
      K := (K xor Shift_Right (K, 16)) * 16#7FEB_352D#;
      K := (K xor Shift_Right (K, 15)) * 16#846C_A68B#;
      return Long_Float (K xor Shift_Right (K, 16)) / 4_294_967_296.0 < P;
   end Peace_Fire;
   --  combat.ts peaceFireOpportunity: a draw that never touches the stream.

   Act      : array (1 .. Max_People) of Integer_32;
   Act_Key  : array (1 .. Max_People) of Integer_32;
   By_Key   : array (1 .. Max_People) of Integer;
   Near     : array (1 .. Max_People) of Integer_32;

   procedure Office_Defence (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry);

   procedure Tick_Combat
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry)
   is
      N : Integer := 0;
      Width : constant Integer_32 := C.W + 4;
      function Key_Of (GX, GY : Integer_32) return Integer_32 is (GY * Width + GX);
      A, B, Q, Target, O : Integer_32;
      M : Integer;
      D2, Best, Range2, Heat : Long_Float;
      In_Battle, Rolled : Boolean;
      Outcome : Hood.Population.Fbi.Arrest_Outcome;
      pragma Warnings (Off, Outcome);
   begin
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Status = Active and then not Escaping (S, P) and then On_Street (S.People (P))
           and then (S.People (P).Gang /= 0 or else S.People (P).Kind in R_Police | R_Fbi)
         then
            N := N + 1;
            Act (N) := P;
            Act_Key (N) := Key_Of (Floor_Int (S.People (P).X / Grid_Cell), Floor_Int (S.People (P).Y / Grid_Cell));
         end if;
      end loop;
      if N >= 2 then
         --  The grid's buckets: by key, each in the order of the list.
         for I in 1 .. N loop
            declare
               J : Integer := I - 1;
            begin
               while J >= 1 and then Act_Key (By_Key (J)) > Act_Key (I) loop
                  By_Key (J + 1) := By_Key (J);
                  J := J - 1;
               end loop;
               By_Key (J + 1) := I;
            end;
         end loop;
         for I in 1 .. N loop
            A := Act (I);
            if S.People (A).Status /= Active then
               goto Next_Actor;
            end if;
            --  neighbours: the nine cells round his, row by row.
            M := 0;
            declare
               GX : constant Integer_32 := Floor_Int (S.People (A).X / Grid_Cell);
               GY : constant Integer_32 := Floor_Int (S.People (A).Y / Grid_Cell);
               K, Lo, Hi, Mid : Integer;
            begin
               for DY in Integer_32 range -1 .. 1 loop
                  for DX in Integer_32 range -1 .. 1 loop
                     K := Integer (Key_Of (GX + DX, GY + DY));
                     Lo := 1;
                     Hi := N + 1;
                     while Lo < Hi loop
                        Mid := (Lo + Hi) / 2;
                        if Integer (Act_Key (By_Key (Mid))) < K then
                           Lo := Mid + 1;
                        else
                           Hi := Mid;
                        end if;
                     end loop;
                     while Lo <= N and then Integer (Act_Key (By_Key (Lo))) = K loop
                        if Act (By_Key (Lo)) /= A then
                           M := M + 1;
                           Near (M) := Act (By_Key (Lo));
                        end if;
                        Lo := Lo + 1;
                     end loop;
                  end loop;
               end loop;
            end;

            O := S.People (A).Order;
            if O /= No_Id and then S.Orders (O).Kind = O_Ambush and then S.Orders (O).State = Executing
              and then (for some K in 1 .. Integer (S.Orders (O).Assigned_Count) => S.Orders (O).Assigned (K) = A)
            then
               --  An ambush: the job itself, never mere diplomacy.
               if not In_Ambush_Area (C, S.Orders (O), S.People (A).X, S.People (A).Y) then
                  goto Next_Actor;
               end if;
               if S.People (A).In_Vehicle and then Weapon_Of (A) = No_Weapon then
                  Transport.Alight (S, C, A);
                  goto Next_Actor;
               end if;
               Range2 := Reach (A) ** 2;
               Target := S.Orders (O).Target_Person;
               if not Valid_Ambush_Target (S, C, S.Orders (O), Target) then
                  S.Orders (O).Target_Person := No_Id;
                  Target := No_Id;
                  Best := 0.0;
                  for K in 1 .. M loop
                     Q := Near (K);
                     if Valid_Ambush_Target (S, C, S.Orders (O), Q) then
                        D2 := (S.People (A).X - S.People (Q).X) ** 2 + (S.People (A).Y - S.People (Q).Y) ** 2;
                        if D2 <= Range2
                          and then (Target = No_Id or else D2 < Best
                                    or else (D2 = Best and then S.People (Q).Id < S.People (Target).Id))
                        then
                           Target := Q;
                           Best := D2;
                        end if;
                     end if;
                  end loop;
               end if;
               if Target /= No_Id
                 and then (S.People (A).X - S.People (Target).X) ** 2 + (S.People (A).Y - S.People (Target).Y) ** 2
                          <= Range2
               then
                  S.Orders (O).Target_Person := Target;
                  Walk.Clear_Destination (S, A);
                  S.Gangs (S.Orders (O).Gang).Offered (S.People (Target).Gang) := War;
                  Hood.Population.Law.Provoke
                    (S, S.People (Target).Gang, S.Orders (O).Gang, Hood.Population.Law.Hostility_Kill);
                  Exchange (S, C, Main, A, Target, Fire_Rate (Weapon_Of (A)));
               end if;
               goto Next_Actor;
            end if;

            In_Battle := False;
            for K in 1 .. M loop
               B := Near (K);
               if S.People (B).Status /= Active then
                  goto Next_B;
               end if;
               --  Police and FBI arrest rather than shoot, when they can.
               if S.People (A).Kind in R_Police | R_Fbi and then S.People (B).Gang /= 0 then
                  declare
                     GB : constant Gang_Id := S.People (B).Gang;
                  begin
                     if Hood.Population.Law.On_Payroll (S.People (A), GB) or else S.People (A).Bribed_By = GB then
                        goto Next_B;
                     end if;
                     D2 := (S.People (A).X - S.People (B).X) ** 2 + (S.People (A).Y - S.People (B).Y) ** 2;
                     if D2 > Arrest_Reach * Arrest_Reach then
                        goto Next_B;
                     end if;
                     Heat := S.People (B).Wanted + (if S.People (A).Kind = R_Fbi then 25.0 else 0.0)
                       - S.People (A).Opinion (GB) * 0.5;
                     if Heat > 45.0 then
                        Chance_F (S, Main, 0.004 * (Heat / 100.0), Rolled);
                        if Rolled then
                           Hood.Population.Fbi.Street_Arrest (S, C, Main, A, B, Outcome);
                        end if;
                     end if;
                  end;
                  goto Next_B;
               end if;
               --  Gang on gang. A man shot at fires back at the shooter,
               --  whatever the stance or the block.
               if not (S.People (A).Gang /= 0 and then S.People (B).Gang /= 0
                       and then S.People (A).Gang /= S.People (B).Gang
                       and then S.People (A).Fire_By = B and then S.People (A).Fire_Until > Now (S))
                 and then not Gang_Hostile (S, C, A, B)
               then
                  goto Next_B;
               end if;
               if (S.People (A).X - S.People (B).X) ** 2 + (S.People (A).Y - S.People (B).Y) ** 2 > Reach (A) ** 2 then
                  goto Next_B;
               end if;
               In_Battle := True;
               Chance_F (S, Main, 0.09 * Long_Float (Fire_Rate (Weapon_Of (A))), Rolled);
               if Rolled then
                  Exchange (S, C, Main, A, B);
                  exit;
               end if;
               <<Next_B>>
            end loop;

            --  A rare accidental shot by a dull armed hood.
            if In_Battle or else S.People (A).Kind /= R_Hood or else S.People (A).Gang = 0
              or else S.People (A).Skills (Intelligence) >= 5 or else Explicit_Task (S, A) or else Excluded (A)
              or else Weapon_Of (A) = No_Weapon
            then
               goto Next_Actor;
            end if;
            Target := No_Id;
            Best := Reach (A) * Reach (A);
            for K in 1 .. M loop
               Q := Near (K);
               if S.People (Q).Status = Active and then S.People (Q).Gang /= 0
                 and then S.People (Q).Gang /= S.People (A).Gang
                 and then S.Gangs (S.People (A).Gang).Offered (S.People (Q).Gang) = Peace
               then
                  D2 := (S.People (A).X - S.People (Q).X) ** 2 + (S.People (A).Y - S.People (Q).Y) ** 2;
                  if D2 < Best or else (D2 = Best and then (Target = No_Id or else S.People (Q).Id < S.People (Target).Id))
                  then
                     Target := Q;
                     Best := D2;
                  end if;
               end if;
            end loop;
            if Target /= No_Id
              and then Peace_Fire (Hood.Random.State (Main), S.Week, S.Minute, S.People (A).Id,
                                   Min (1.0, 0.0001 * Max (0.0, 2.5 - Stars (S.People (A), Intelligence))))
            then
               Exchange (S, C, Main, A, Target);
            end if;
            <<Next_Actor>>
         end loop;
      end if;
      Office_Defence (S, C, Main);
   end Tick_Combat;

   procedure Office_Defence (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry) is
      Def : array (1 .. Max_Pool) of Integer_32;
      ND : Integer;
      G : Gang_Ref;
      Office, D, T, P, Shooter : Integer_32;
      Best, D2 : Long_Float;
      Rolled : Boolean;
   begin
      Find_Attacks (S, C);
      for J in 1 .. Att_Count loop
         Office := Att_Office (J);
         G := S.Extra (Office).Owner_Gang;
         if G /= 0 then
            ND := 0;
            for K in 1 .. Integer (S.Gangs (G).Pool_Count) loop
               P := S.Gangs (G).Pool (K);
               if P /= No_Id and then Pool_Hood_Inside (S, C, P, Office) then
                  ND := ND + 1;
                  Def (ND) := P;
               end if;
            end loop;
            for K in 1 .. ND loop
               D := Def (K);
               T := No_Id;
               Best := 0.0;
               for I in 1 .. Att_Men_Count (J) loop
                  P := Att_Men (J, I);
                  if S.People (P).Status = Active then
                     D2 := (S.People (D).X - S.People (P).X) ** 2 + (S.People (D).Y - S.People (P).Y) ** 2;
                     if T = No_Id or else D2 < Best or else (D2 = Best and then S.People (P).Id < S.People (T).Id) then
                        T := P;
                        Best := D2;
                     end if;
                  end if;
               end loop;
               exit when T = No_Id or else S.People (D).Status /= Active;
               Chance_F (S, Main, 0.09 * Long_Float (Fire_Rate (Weapon_Of (D))), Rolled);
               if Rolled then
                  Exchange (S, C, Main, D, T);
               end if;
            end loop;
            for I in 1 .. Att_Men_Count (J) loop
               P := Att_Men (J, I);
               Shooter := S.People (P).Fire_By;
               if S.People (P).Status = Active and then Shooter /= No_Id and then S.People (P).Fire_Until > Now (S)
                 and then (for some K in 1 .. ND => Def (K) = Shooter) and then S.People (Shooter).Status = Active
               then
                  Chance_F (S, Main, 0.09 * Long_Float (Fire_Rate (Weapon_Of (P))), Rolled);
                  if Rolled then
                     Exchange (S, C, Main, P, Shooter);
                  end if;
               end if;
            end loop;
         end if;
      end loop;
   end Office_Defence;
   --  tickOfficeDefence: the pool inside fights the men at the door.

   ---------------------------------------------------------------------
   --  What a man sees (sightings.ts), the Standard rules
   ---------------------------------------------------------------------

   Ticks_Per_Minute : constant := 10;   --  24,000 Standard-rules ticks a week over 2,400 minutes
   Look_Period      : constant := 32;
   Sight_Cells      : constant := 9;
   Chase_Look_Ticks : constant := 12;
   Message_Near     : constant Long_Float := 1000.0 / 96.0 * Cell_M;
   Tan_Eighth       : constant Long_Float := 0.41421356237309503;  --  tan (pi / 8)

   function FD (A, B : Integer_32) return Integer_32 is
     (if A >= 0 then A / B else -((-A + B - 1) / B));
   --  Math.floor (a / b) for b > 0

   function Cell_Of (V : Long_Float) return Integer_32 is (Floor_Int (V / Cell_M));

   function Counts (P : Person_Rec) return Boolean is (P.Kind in R_Boss | R_Lieutenant | R_Hood);
   function Outdoors (P : Person_Rec) return Boolean is (P.Status = Active and then P.Building = No_Id);
   function Is_Walking (P : Person_Rec) return Boolean is
     (not P.In_Vehicle and then not P.Halted and then (P.Path_Len > 0 or else P.Walking));

   function Looks_This_Minute (S : Population_State; P : Integer_32) return Boolean is
      Q : Person_Rec renames S.People (P);
      Phase : constant Integer_32 :=
        Integer_32 (Unsigned_32'Mod (Q.Id * 11) and 31) + (if Is_Walking (Q) then 16 else 0);
      T0 : constant Integer_32 := ((S.Week - 1) * Minutes_Per_Week + S.Minute) * Ticks_Per_Minute + Phase;
   begin
      return FD (T0 + Ticks_Per_Minute - 1, Look_Period) > FD (T0 - 1, Look_Period);
   end Looks_This_Minute;

   function Chasing (S : Population_State; P : Integer_32) return Boolean is
      O : constant Integer_32 := S.People (P).Order;
   begin
      if O /= No_Id and then S.Orders (O).Kind in O_Kill | O_Assault | O_Kidnap | O_Recruit
        and then S.Orders (O).Target_Person /= No_Id
        and then S.Orders (O).State in Travelling | Waiting | Executing
      then
         return True;
      end if;
      return S.People (P).SO not in SO_None | SO_Go_To and then S.People (P).SO_Target /= No_Id;
   end Chasing;

   function Spotter_Looks (S : Population_State; P : Integer_32) return Boolean is
      T0 : Integer_32;
   begin
      if S.People (P).In_Vehicle then
         return False;
      end if;
      if Is_Walking (S.People (P)) or else not Chasing (S, P) then
         return Looks_This_Minute (S, P);
      end if;
      T0 := ((S.Week - 1) * Minutes_Per_Week + S.Minute) * Ticks_Per_Minute
        + Integer_32 (Unsigned_32'Mod (S.People (P).Id * 11) and 31);
      for K in Integer_32 range 0 .. Ticks_Per_Minute - 1 loop
         if Integer_32 (Unsigned_32'Mod (T0 + K) and 255) mod Chase_Look_Ticks = 0 then
            return True;
         end if;
      end loop;
      return False;
   end Spotter_Looks;
   --  spotterLooksThisMinute: never from a car; on a chase every 12 ticks.

   function Fighting (S : Population_State; P : Integer_32) return Boolean is
     ((S.People (P).CC_On and then S.People (P).CC_Blow and then S.People (P).CC_Week = S.Week
       and then S.People (P).CC_Minute >= S.Minute - 1)
      or else (S.People (P).Fire_Until /= -1
               and then S.People (P).Fire_Until - Under_Fire_Minutes >= Now (S) - 1));

   --  The cells a walking man scans ahead, for each of the eight headings.
   Ahead_Built : Boolean := False;
   Ahead : array (0 .. 7, -12 .. 12, -12 .. 12) of Boolean;
   Step_X : constant array (0 .. 7) of Integer := [1, 1, 0, -1, -1, -1, 0, 1];
   Step_Y : constant array (0 .. 7) of Integer := [0, 1, 1, 1, 0, -1, -1, -1];

   procedure Build_Ahead is
      procedure Line (H, X, Y, N : Integer) is
      begin
         for I in 0 .. N - 1 loop
            Ahead (H, X + I * Step_X (H), Y + I * Step_Y (H)) := True;
         end loop;
      end Line;
      DX, DY, AX, AY, BX, BY : Integer;
   begin
      Ahead := [others => [others => [others => False]]];
      for H in 0 .. 7 loop
         DX := Step_X (H);
         DY := Step_Y (H);
         if DX /= 0 and then DY /= 0 then
            Line (H, 0, 0, 4);
            AX := 0;
            AY := 0;
            BX := 0;
            BY := 0;
            for K in 1 .. 6 loop
               if K mod 2 = 1 then
                  AY := AY + DY;
                  BX := BX + DX;
               else
                  AX := AX - DX;
                  BY := BY - DY;
               end if;
               Line (H, AX, AY, 4);
               Line (H, BX, BY, 4);
            end loop;
         else
            Line (H, 0, 0, 5);
            for K in 1 .. 4 loop
               Line (H, DY * K, DX * K, 4);
               Line (H, (-DY) * K, (-DX) * K, 4);
            end loop;
         end if;
      end loop;
      Ahead_Built := True;
   end Build_Ahead;
   --  sightings.ts lookAheadCells (0x6F6BE0).

   function Heading (S : Population_State; P : Integer_32) return Integer is
      Q : Person_Rec renames S.People (P);
      TX, TY, UX, UY, A, B : Long_Float;
   begin
      if Q.Path_Len > 0 then
         declare
            Pt : constant Walk.Point := Walk.Point_Of (S, P, 0);
         begin
            TX := Pt.X;
            TY := Pt.Y;
         end;
      elsif Q.Walking then
         TX := Q.DX;
         TY := Q.DY;
      else
         return -1;
      end if;
      UX := TX - Q.X;
      UY := TY - Q.Y;
      if UX = 0.0 and then UY = 0.0 then
         return -1;
      end if;
      A := abs UX;
      B := abs UY;
      if B <= A * Tan_Eighth then
         return (if UX > 0.0 then 0 else 4);
      elsif A <= B * Tan_Eighth then
         return (if UY > 0.0 then 2 else 6);
      elsif UX > 0.0 then
         return (if UY > 0.0 then 1 else 7);
      else
         return (if UY > 0.0 then 3 else 5);
      end if;
   end Heading;
   --  heading: the eighth of the compass he is walking towards.

   function Cell_Blocks_View (C : Hood.City.City_State; CX, CY : Integer_32) return Boolean is
      X : constant Long_Float := (Long_Float (CX) + 0.5) * Cell_M;
      Y : constant Long_Float := (Long_Float (CY) + 0.5) * Cell_M;
      B : constant Integer_32 := Block_At_Pos (C, X, Y);
   begin
      if B = No_Id then
         return True;
      end if;
      if C.Blocks (B).Use_Of not in Hood.City.Urban | Hood.City.Civic_Site then
         return False;
      end if;
      declare
         R : Hood.City.Block_Rec renames C.Blocks (B);
         RX : constant Long_Float := Long_Float (Block_Rect_X (R));
         RY : constant Long_Float := Long_Float (Block_Rect_Y (R));
      begin
         return X >= RX and then X <= RX + Long_Float (Block_Rect_W (R))
           and then Y >= RY and then Y <= RY + Long_Float (Block_Rect_H (R));
      end;
   end Cell_Blocks_View;
   --  cellBlocksView: a cell whose middle lies on a block's buildings.

   function In_View (C : Hood.City.City_State; FX, FY, TX, TY : Long_Float) return Boolean is
      Eighth : constant Long_Float := Cell_M / 8.0;
      X0, Y0, X1, Y1, Tmp, DX, DY, Sg, X, Y, C0X, C0Y, N, E, Up, Back, Inc : Integer_32;
      function Open (PX, PY : Integer_32) return Boolean is (not Cell_Blocks_View (C, FD (PX, 8), FD (PY, 8)));
      function Still_Home (PX, PY : Integer_32) return Boolean is (FD (PX, 8) = C0X and then FD (PY, 8) = C0Y);
   begin
      if Cell_Of (FX) = Cell_Of (TX) and then Cell_Of (FY) = Cell_Of (TY) then
         return True;
      end if;
      X0 := Floor_Int (FX / Eighth);
      Y0 := Floor_Int (FY / Eighth);
      X1 := Floor_Int (TX / Eighth);
      Y1 := Floor_Int (TY / Eighth);
      if Y1 < Y0 then
         Tmp := X0; X0 := X1; X1 := Tmp;
         Tmp := Y0; Y0 := Y1; Y1 := Tmp;
      end if;
      DY := Y1 - Y0;
      Sg := (if X1 - X0 > 0 then 1 else -1);
      DX := abs (X1 - X0);
      C0X := FD (X0, 8);
      C0Y := FD (Y0, 8);
      X := X0;
      Y := Y0;
      if not Open (X, Y) then
         return False;
      end if;
      if DY < DX then
         Up := 2 * DY;
         Back := -(2 * DX);
         N := DX;
         E := 2 * DY - DX;
         loop
            loop
               if N = 0 then
                  return True;
               end if;
               N := N - 1;
               Inc := Up;
               if E >= 0 then
                  Y := Y + 1;
                  Inc := Up + Back;
               end if;
               E := E + Inc;
               X := X + Sg;
               exit when not Still_Home (X, Y);
            end loop;
            if not Open (X, Y) then
               return False;
            end if;
         end loop;
      end if;
      Up := 2 * DX;     --  across
      Back := -(2 * DY);
      N := DY;
      E := 2 * DX - DY;
      loop
         loop
            if N = 0 then
               return True;
            end if;
            N := N - 1;
            Inc := Up;
            if E >= 0 then
               X := X + Sg;
               Inc := Up + Back;
            end if;
            E := E + Inc;
            Y := Y + 1;
            exit when not Still_Home (X, Y);
         end loop;
         if not Open (X, Y) then
            return False;
         end if;
      end loop;
   end In_View;
   --  inView (0x609200): a line in eighths of a cell crossing no building cell.

   function Spotter_Sees
     (S : Population_State; C : Hood.City.City_State; Spotter, Man : Integer_32) return Boolean
   is
      OX : constant Integer_32 := Cell_Of (S.People (Man).X) - Cell_Of (S.People (Spotter).X);
      OY : constant Integer_32 := Cell_Of (S.People (Man).Y) - Cell_Of (S.People (Spotter).Y);
      H : constant Integer := (if Is_Walking (S.People (Spotter)) then Heading (S, Spotter) else -1);
   begin
      if H >= 0 then
         if not Ahead_Built then
            Build_Ahead;
         end if;
         if abs OX > 12 or else abs OY > 12 or else not Ahead (H, Integer (OX), Integer (OY)) then
            return False;
         end if;
      elsif abs OX > Sight_Cells or else abs OY > Sight_Cells then
         return False;
      end if;
      if Cell_Blocks_View (C, Cell_Of (S.People (Man).X), Cell_Of (S.People (Man).Y)) then
         return False;
      end if;
      return In_View (C, S.People (Spotter).X, S.People (Spotter).Y, S.People (Man).X, S.People (Man).Y);
   end Spotter_Sees;

   --  Where the rival men stood before this minute (sightingCells).
   Before_X, Before_Y : array (Integer_32 range 0 .. Max_People - 1) of Integer_32;
   Has_Before : array (Integer_32 range 0 .. Max_People - 1) of Boolean;
   Before_Count : Integer_32 := 0;

   procedure Capture_Before (S : Population_State) is
   begin
      for P in Integer_32 range 0 .. S.Count - 1 loop
         Has_Before (P) := S.People (P).Gang /= 0 and then Counts (S.People (P)) and then Outdoors (S.People (P));
         if Has_Before (P) then
            Before_X (P) := Cell_Of (S.People (P).X);
            Before_Y (P) := Cell_Of (S.People (P).Y);
         end if;
      end loop;
      Before_Count := S.Count;
   end Capture_Before;

   --  A message's street corner (cityLayout.ts streetLocation) as a number:
   --  the same text gives the same number.
   function Corner_Key (C : Hood.City.City_State; X, Y : Long_Float) return Integer_32 is
      FX : constant Long_Float := X / 54.0;
      FY : constant Long_Float := Y / 54.0;
      LX : constant Integer_32 := Round_Int (FX);
      LY : constant Integer_32 := Round_Int (FY);
      DX : constant Long_Float := abs (FX - Long_Float (LX)) * 54.0;
      DY : constant Long_Float := abs (FY - Long_Float (LY)) * 54.0;
      B : constant Integer_32 := Block_At_Pos (C, X, Y);
      function CX (L : Integer_32) return Integer_32 is (Integer_32'Max (0, Integer_32'Min (C.W, L)));
      function CY (L : Integer_32) return Integer_32 is (Integer_32'Max (0, Integer_32'Min (C.H, L)));
      function Key (Kind, A, P, Q : Integer_32) return Integer_32 is
        (Kind * 16#100_0000# + A * 16#1_0000# + P * 16#100# + Q);
   begin
      if B /= No_Id and then C.Blocks (B).Use_Of = Hood.City.Avenue then
         declare
            GX : constant Integer_32 := C.Blocks (B).GX;
            GY : constant Integer_32 := C.Blocks (B).GY;
         begin
            case C.Blocks (B).Content is
               when 37 => return Key (1, 0, 0, 0);
               when 35 => return Key (2, CX (GX), CY (GY), CY (GY + 1));
               when 34 => return Key (3, CY (GY), CX (GX), CX (GX + 1));
               when others => return Key (4, CX (GX), CY (GY), 0);
            end case;
         end;
      end if;
      if Min (DX, DY) > 7.0 and then B /= No_Id then
         if C.Blocks (B).Use_Of = Hood.City.Water then
            return Key (5, 0, 0, 0);
         elsif C.Blocks (B).Use_Of = Hood.City.Park then
            return Key (6, 0, 0, 0) + C.Blocks (B).Name + 1;
         end if;
      end if;
      if DX < 14.0 and then DY < 14.0 then
         return Key (4, CX (LX), CY (LY), 0);
      elsif DX <= DY then
         return Key (2, CX (LX), CY (Floor_Int (FY)), CY (Floor_Int (FY) + 1));
      else
         return Key (3, CY (LY), CX (Floor_Int (FX)), CX (Floor_Int (FX) + 1));
      end if;
   end Corner_Key;

   function Pack (X, Y : Long_Float) return Integer_32 is
     (Round_Int (Max (0.0, X) * 4.0) * 16_384 + Integer_32'Min (16_383, Round_Int (Max (0.0, Y) * 4.0)));
   procedure Unpack (D : Integer_32; X, Y : out Long_Float) is
   begin
      X := Long_Float (D / 16_384) / 4.0;
      Y := Long_Float (D mod 16_384) / 4.0;
   end Unpack;
   --  The tip's position rides in its D field (to quarter metres), which
   --  its text does not use.

   procedure Post_Tip
     (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id; Msg : Line_Rec;
      Use_Corner : Boolean; X, Y : Long_Float)
   is
      Corner : constant Integer_32 := (if Use_Corner then Corner_Key (C, X, Y) else 0);
      K : Integer := 1;
      MX, MY : Long_Float;
   begin
      while K <= Integer (S.Message_Count) loop
         if S.Messages (K).Kind = Msg.Kind then
            Unpack (S.Messages (K).D, MX, MY);
            if Use_Corner and then Corner_Key (C, MX, MY) /= Corner then
               K := K + 1;
            elsif Dist (MX, MY, X, Y) < Message_Near then
               return;
            else
               for J in K .. Integer (S.Message_Count) - 1 loop
                  S.Messages (J) := S.Messages (J + 1);
               end loop;
               S.Message_Count := S.Message_Count - 1;
            end if;
         else
            K := K + 1;
         end if;
      end loop;
      Report (S, G, (Msg.Kind, Msg.A, Msg.B, Msg.C, Pack (X, Y)));
   end Post_Tip;
   --  sightings.ts, the message box (0x481E20): one near the same corner drops the new tip;
   --  one further off is taken out.

   procedure Spotted
     (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id; Man, Spotter, Shop : Integer_32)
   is
      Gr : Gang_Rec renames S.Gangs (G);
   begin
      if not (for some K in 1 .. Integer (Gr.Known_Men_Count) => Gr.Known_Men (K) = Man)
        and then Gr.Known_Men_Count < Max_Known
      then
         Gr.Known_Men_Count := Gr.Known_Men_Count + 1;
         Gr.Known_Men (Integer (Gr.Known_Men_Count)) := Man;
      end if;
      Post_Tip (S, C, G, Line (M_Spotted, Man, Spotter, Shop), True, S.People (Man).X, S.People (Man).Y);
   end Spotted;

   Spotters, Strangers, Passers, Fighters : array (1 .. Max_People) of Integer_32;
   Max_Shop_Cells : constant := 4_096;  --  proposed
   Shop_X, Shop_Y, Shop_Of : array (1 .. Max_Shop_Cells) of Integer_32;

   procedure Tick_Sightings
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry)
   is
      Player : Gang_Ref := 0;
      NS, NT, NP, NF : Integer := 0;
      Shops : Integer := 0;
      Shops_Known : Boolean := False;
      Stealth_B, R, NX, NY, FX, FY, Steps, CX, CY : Integer_32;
      Seen_By : Integer_32;

      procedure Build_Shops is
         E : Integer_32;
         RX, RY, RW, RH, MX, MY : Long_Float;
      begin
         Shops_Known := True;
         for B in Integer_32 range 0 .. C.Building_Count - 1 loop
            if Live (C, B) and then S.Extra (B).Protect_Gang = Player and then S.Extra (B).State /= B_Destroyed then
               E := (if S.Extra (B).Front_Of /= No_Id then S.Extra (B).Front_Of else B);
               declare
                  L : Hood.City.Lot_Rec renames C.Lots (C.Buildings (E).Lot);
               begin
                  RX := L.FX;
                  RY := L.FY;
                  RW := L.FW;
                  RH := L.FH;
               end;
               for X in Cell_Of (RX) .. Cell_Of (RX + RW) loop
                  for Y in Cell_Of (RY) .. Cell_Of (RY + RH) loop
                     MX := (Long_Float (X) + 0.5) * Cell_M;
                     MY := (Long_Float (Y) + 0.5) * Cell_M;
                     if MX >= RX and then MX <= RX + RW and then MY >= RY and then MY <= RY + RH
                       and then Shops < Max_Shop_Cells
                     then
                        Shops := Shops + 1;
                        Shop_X (Shops) := X;
                        Shop_Y (Shops) := Y;
                        Shop_Of (Shops) := B;
                     end if;
                  end loop;
               end loop;
            end if;
         end loop;
      end Build_Shops;
      --  businessCells: the cells whose middle lies on its (front's) lot.
   begin
      for G in Gang_Id loop
         if Player = 0 and then S.Gangs (G).Player and then not S.Gangs (G).Eliminated then
            Player := G;
         end if;
      end loop;
      if Player = 0 then
         return;
      end if;
      for P in Integer_32 range 0 .. S.Count - 1 loop
         declare
            Q : Person_Rec renames S.People (P);
         begin
            if Q.Gang = 0 or else not Outdoors (Q) then
               null;
            elsif Q.Gang = Player then
               if Counts (Q) and then Spotter_Looks (S, P) then
                  NS := NS + 1;
                  Spotters (NS) := P;
               end if;
            elsif not S.Gangs (Q.Gang).Eliminated then
               if Fighting (S, P) then
                  NF := NF + 1;
                  Fighters (NF) := P;
               end if;
               if Counts (Q) then
                  if not (for some K in 1 .. Integer (S.Gangs (Player).Known_Men_Count) =>
                            S.Gangs (Player).Known_Men (K) = P)
                  then
                     NT := NT + 1;
                     Strangers (NT) := P;
                  end if;
                  if not Q.In_Vehicle then
                     NP := NP + 1;
                     Passers (NP) := P;
                  end if;
               end if;
            end if;
         end;
      end loop;
      --  A look that falls on a rival in a fight (0x480700).
      for K in 1 .. NF loop
         for J in 1 .. NS loop
            if Spotter_Sees (S, C, Spotters (J), Fighters (K)) then
               Post_Tip (S, C, Player, Line (M_Fight_On, Fighters (K)), False,
                              S.People (Fighters (K)).X, S.People (Fighters (K)).Y);
               exit;
            end if;
         end loop;
      end loop;
      --  A stranger noticed (0x6F66E0).
      for K in 1 .. NT loop
         Stealth_B := Skill_Byte (Stars (S.People (Strangers (K)), Stealth));
         Seen_By := No_Id;
         for J in 1 .. NS loop
            if Spotter_Sees (S, C, Spotters (J), Strangers (K)) then
               Int (S, Main, 0, 62, R);
               if Stealth_B < R + Int_Byte (Stars (S.People (Spotters (J)), Intelligence)) then
                  Seen_By := Spotters (J);
                  exit;
               end if;
            end if;
         end loop;
         if Seen_By /= No_Id then
            Spotted (S, C, Player, Strangers (K), Seen_By, No_Id);
         end if;
      end loop;
      --  A protected business sees a rival walk past (0x5A3C90, event 9).
      for K in 1 .. NP loop
         declare
            P : constant Integer_32 := Passers (K);
            Was : constant Boolean := P < Before_Count and then Has_Before (P);
         begin
            NX := Cell_Of (S.People (P).X);
            NY := Cell_Of (S.People (P).Y);
            if not (Was and then Before_X (P) = NX and then Before_Y (P) = NY) then
               if Was then
                  FX := Before_X (P);
                  FY := Before_Y (P);
                  Steps := Integer_32'Max (abs (NX - FX), abs (NY - FY));
               else
                  FX := NX;
                  FY := NY;
                  Steps := 1;
               end if;
               Stealth_B := Skill_Byte (Stars (S.People (P), Stealth));
               for I in 1 .. Steps loop
                  if Was then
                     CX := FX + Round_Int (Long_Float (NX - FX) * Long_Float (I) / Long_Float (Steps));
                     CY := FY + Round_Int (Long_Float (NY - FY) * Long_Float (I) / Long_Float (Steps));
                  else
                     CX := NX;
                     CY := NY;
                  end if;
                  for DX in Integer_32 range -1 .. 1 loop
                     for DY in Integer_32 range -1 .. 1 loop
                        if not Shops_Known then
                           Build_Shops;
                        end if;
                        for J in 1 .. Shops loop
                           if Shop_X (J) = CX + DX and then Shop_Y (J) = CY + DY then
                              Int (S, Main, 0, 255, R);
                              if R > Stealth_B then
                                 Spotted (S, C, Player, P, No_Id, Shop_Of (J));
                              end if;
                           end if;
                        end loop;
                     end loop;
                  end loop;
               end loop;
            end if;
         end;
      end loop;
   end Tick_Sightings;
   --  tickSightings with passingBy and cellsEntered.

end Hood.Population.Fights;
