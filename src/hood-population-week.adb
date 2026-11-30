with Hood.Population.Books;
with Hood.Population.Transport;
with Hood.Floats;
with Hood.Population.Crews;
with Hood.Population.Orders;
with Hood.Population.Setup;
with Hood.Population.Traffic;
with Hood.Population.Walk;
with Hood.Population.Law;
with Hood.Population.Fbi;
with Hood.Population.Fights;
with Hood.Population.Damage;

package body Hood.Population.Week is

   use Hood.Floats;

   Cell : constant Long_Float := 54.0;  --  one block cell
   Slices : constant := 6;                    --  sim.ts:55 AMBIENT_SLICES

   --  The people in 1.2.91's walking order: slice by slice (id mod 6), each
   --  slice in id order. Rebuilt when somebody joins the city.
   Order       : array (Integer_32 range 0 .. Max_People - 1) of Integer_32;
   Order_Count : Integer_32 := -1;
   Order_Last  : Integer_32 := -1;

   procedure Build_Order (S : Population_State) is
      N : Integer_32 := 0;
   begin
      for Slice in Integer_32 range 0 .. Slices - 1 loop
         for I in Integer_32 range 0 .. S.Count - 1 loop
            if S.People (I).Id mod Slices = Slice then
               Order (N) := I;
               N := N + 1;
            end if;
         end loop;
      end loop;
      Order_Count := S.Count;
      Order_Last := (if S.Count > 0 then S.People (S.Count - 1).Id else -1);
   end Build_Order;

   ---------------------------------------------------------------------
   --  Draws, counted for the +/-20 % check
   ---------------------------------------------------------------------

   procedure Chance
     (S : in out Population_State; Main : in out Hood.Random.Mulberry;
      Num, Den : Unsigned_32; Result : out Boolean) is
   begin
      Hood.Random.Chance (Main, Num, Den, Result);
      S.Draws_This_Week := S.Draws_This_Week + 1;
   end Chance;

   procedure Int
     (S : in out Population_State; Main : in out Hood.Random.Mulberry;
      Min, Max : Integer_32; Value : out Integer_32) is
   begin
      Hood.Random.Int (Main, Min, Max, Value);
      S.Draws_This_Week := S.Draws_This_Week + 1;
   end Int;

   ---------------------------------------------------------------------
   --  Walking
   ---------------------------------------------------------------------

   --  How strongly a block draws errands (ambient.ts tradingOn): the plan's
   --  land value in the Standard city, else its trading businesses.
   function Draw_Of
     (S : Population_State; C : Hood.City.City_State; B : Integer_32)
      return Integer_32 is
     (if C.Standard then C.Blocks (B).Plan_Value else S.Trading (B));

   --  ambient.ts wanderTo: up to four tries for a block with a pavement
   --  within Radius blocks; of the first two found the busier one; then a
   --  spot on its pavement.
   procedure Wander
     (S : in out Population_State; C : Hood.City.City_State;
      Main : in out Hood.Random.Mulberry; I : Integer_32; Radius : Integer_32)
   is
      P  : Person_Rec renames S.People (I);
      GX : constant Integer_32 := Floor_Int (P.X / Cell);
      GY : constant Integer_32 := Floor_Int (P.Y / Cell);
      Found : Integer_32 := 0;
      Best  : Integer_32 := No_Id;
      NX, NY, Cand, Spot : Integer_32;
      Attempt : Integer_32 := 0;
   begin
      while Attempt < 4 and then Found < 2 loop
         Int (S, Main, -Radius, Radius, NX);
         NX := Integer_32'Max (0, Integer_32'Min (C.W - 1, GX + NX));
         Int (S, Main, -Radius, Radius, NY);
         NY := Integer_32'Max (0, Integer_32'Min (C.H - 1, GY + NY));
         Cand := Block_At (C, NX, NY);
         if Cand /= No_Id and then Has_Footway (C, Cand) then
            Found := Found + 1;
            if Best = No_Id or else Draw_Of (S, C, Cand) > Draw_Of (S, C, Best) then
               Best := Cand;
            end if;
         end if;
         Attempt := Attempt + 1;
      end loop;
      if Best = No_Id then
         return;
      end if;
      Int (S, Main, 0, 100_000, Spot);
      declare
         X, Y : Long_Float;
      begin
         Pavement (C.Blocks (Best), Spot, X, Y);
         Walk.Set_Destination (S, C, I, X, Y);
      end;
   end Wander;

   procedure Go_Inside
     (S : in out Population_State; C : Hood.City.City_State;
      I : Integer_32; B : Integer_32)
   is
      L : constant Integer_32 := C.Buildings (B).Lot;
   begin
      S.People (I).In_Vehicle := False;
      S.People (I).Building := B;
      S.People (I).X := C.Lots (L).CX;
      S.People (I).Y := C.Lots (L).CY;
   end Go_Inside;

   function Gang_Office (S : Population_State; C : Hood.City.City_State; B : Integer_32; G : Gang_Ref)
     return Boolean is
     (G /= 0 and then Live (C, B) and then S.Extra (B).Owner_Gang = G
      and then (S.Extra (B).Is_HQ or else C.Buildings (B).Kind_Of = T_Office));

   --  ambient.ts officeNear: the first office of his gang, in building
   --  order, whose door is within 24 m.
   function Office_Near (S : Population_State; C : Hood.City.City_State; I : Integer_32)
     return Integer_32
   is
      G : constant Gang_Ref := S.People (I).Gang;
      X, Y, DX, DY : Long_Float;
   begin
      if G = 0 then
         return No_Id;
      end if;
      for B in Integer_32 range 0 .. C.Building_Count - 1 loop
         if Gang_Office (S, C, B, G) then
            Walk.Door (S, C, B, X, Y);
            DX := X - S.People (I).X;
            DY := Y - S.People (I).Y;
            if Sqrt (DX * DX + DY * DY) < 24.0 then
               return B;
            end if;
         end if;
      end loop;
      return No_Id;
   end Office_Near;

   function Has_Office (S : Population_State; C : Hood.City.City_State; G : Gang_Ref) return Boolean is
   begin
      for B in Integer_32 range 0 .. C.Building_Count - 1 loop
         if Gang_Office (S, C, B, G) then
            return True;
         end if;
      end loop;
      return False;
   end Has_Office;

   --  ambient.ts ambientPerson, for the people of item 4 (nobody is on an
   --  order, in a car, a tram, a meeting or an FBI case yet).
   procedure Ambient
     (S : in out Population_State; C : Hood.City.City_State;
      Main : in out Hood.Random.Mulberry; I : Integer_32)
   is
      Kind : constant Role := S.People (I).Kind;
      Go   : Boolean;
      Arrived : Boolean;
   begin
      if S.People (I).Status /= Active or else S.People (I).Order /= No_Id then
         return;  --  item 5: one on an order is moved by it
      end if;
      --  Item 7: a street order, an FBI case, a fire escape, a shock or an
      --  emergency call moves him instead (ambient.ts:36, 85-86).
      if S.People (I).SO /= SO_None or else S.People (I).Job /= J_None
        or else S.People (I).Escape /= No_Id or else S.People (I).Shock /= No_Id
        or else S.People (I).Response /= No_Id
        or else Hood.Population.Law.In_Meeting (S, I)
      then
         return;
      end if;
      --  An idle hood or lieutenant waits inside an office of his gang
      --  whose door he stands within 24 m of; away from them he walks home.
      if S.People (I).Gang /= 0 and then not S.People (I).Walking
        and then not S.People (I).In_Vehicle
        and then Kind in R_Hood | R_Lieutenant
        and then S.People (I).Building = No_Id
      then
         declare
            Home : constant Integer_32 := Office_Near (S, C, I);
         begin
            if Home /= No_Id then
               Go_Inside (S, C, I, Home);
               return;
            elsif Has_Office (S, C, S.People (I).Gang) then
               Hood.Population.Orders.Send_Home (S, C, I);
               return;
            end if;
         end;
      end if;
      if S.People (I).Building /= No_Id
        and then Kind not in R_Police | R_Fbi | R_Snitch | R_Reporter
      then
         return;  --  owners and managers stay at their premises
      end if;
      case Kind is
         when R_Citizen | R_Snitch =>
            if S.People (I).Walking then
               Arrived := Transport.Step_Person (S, C, I, Traffic => True);
            else
               Chance (S, Main, 1, 1, Go);  --  min (1, 3 x 1 minute)
               if Go then
                  Wander (S, C, Main, I, 5);
               end if;
            end if;
         when R_Reporter =>
            if S.People (I).Building /= No_Id then
               if S.Extra (S.People (I).Building).Owner_Person = I then
                  return;  --  the editor stays at the newspaper
               end if;
               S.People (I).Building := No_Id;
            end if;
            if S.People (I).Walking then
               Arrived := Transport.Step_Person (S, C, I, Traffic => True);
            else
               Chance (S, Main, 2, 25, Go);  --  0.08
               if Go then
                  Wander (S, C, Main, I, 2);
               end if;
            end if;
         when R_Judge | R_Da | R_Mayor | R_Police_Chief | R_Fbi_Head =>
            if S.People (I).Walking then
               Arrived := Transport.Step_Person (S, C, I, Traffic => True);
            else
               Chance (S, Main, 3, 100, Go);  --  0.03
               if Go then
                  Wander (S, C, Main, I, 1);
               end if;
            end if;
         when R_Police =>
            if S.People (I).Walking then
               Arrived := Transport.Step_Person (S, C, I, Traffic => True);
            else
               Chance (S, Main, 1, 1, Go);  --  min (1, 1 x 1 minute)
               if Go then
                  Wander (S, C, Main, I, 2);
               end if;
            end if;
         when R_Fbi =>
            if S.People (I).Walking then
               Arrived := Transport.Step_Person (S, C, I, Traffic => True);
            else
               Chance (S, Main, 1, 25, Go);  --  0.04
               if Go then
                  Wander (S, C, Main, I, 4);
               end if;
            end if;
         when R_Hood | R_Lieutenant | R_Boss | R_Accountant | R_Lawyer =>
            if S.People (I).Walking then
               Arrived := Transport.Step_Person (S, C, I, Traffic => True);
               if Arrived and then Kind in R_Hood | R_Lieutenant then
                  declare
                     Home : constant Integer_32 := Office_Near (S, C, I);
                  begin
                     if Home /= No_Id then
                        Go_Inside (S, C, I, Home);
                     end if;
                  end;
               end if;
            end if;
         when others =>
            if S.People (I).Walking then
               Arrived := Transport.Step_Person (S, C, I, Traffic => True);
            end if;
      end case;
   end Ambient;

   ---------------------------------------------------------------------
   --  The week
   ---------------------------------------------------------------------

   procedure Launch (S : in out Population_State; C : Hood.City.City_State) is
   begin
      S.Phase := Week_Running;
      S.Minute := 0;
      S.Draws_This_Week := 0;
      S.Beaten_This_Week := 0;
      S.Message_Count := 0;
      S.Log_Count := 0;  --  sim.ts:171: the week log starts afresh
      Hood.Population.Orders.Begin_Week (S, C);
      Hood.Population.Traffic.Open_Week (S, C);
   end Launch;

   function Boss_Gone (S : Population_State; G : Gang_Id) return Boolean is
     (S.People (S.Gangs (G).Boss).Status = Dead
      or else (S.People (S.Gangs (G).Boss).Status = Jailed
               and then S.People (S.Gangs (G).Boss).Jail_Weeks >= 999));

   procedure Tick
     (S    : in out Population_State;
      C    : in out Hood.City.City_State;
      Main : in out Hood.Random.Mulberry) is
   begin
      if Order_Count /= S.Count
        or else Order_Last /= (if S.Count > 0 then S.People (S.Count - 1).Id else -1)
      then
         Build_Order (S);
      end if;
      Hood.Population.Fights.Capture_Before (S);
      S.Minute := S.Minute + 1;
      Hood.Population.Traffic.Begin_Scan;
      for K in Integer_32 range 0 .. S.Count - 1 loop
         Ambient (S, C, Main, Order (K));
         Hood.Population.Traffic.Scan_Person (S, Order (K));
      end loop;
      Hood.Population.Fights.Allocate (S, C);
      Hood.Population.Fights.Capture_Exclusions (S);
      Hood.Population.Traffic.Tick (S, C);
      Hood.Population.Orders.Tick (S, C, Main);
      Hood.Population.Fights.Tick_Street (S, C, Main);
      Hood.Population.Damage.Tick (S, C, Main);
      Hood.Population.Fbi.Tick (S, C, Main);
      Hood.Population.Law.Tick_Jobs (S, C, Main);
      Transport.Reconcile (S, C);
      Hood.Population.Fights.Tick_Combat (S, C, Main);
      Hood.Population.Fights.Tick_Sightings (S, C, Main);
      if S.Week = 1 and then S.Minute = 1 then
         S.Rng_After_Minute_1 := Hood.Random.State (Main);
      end if;
      --  sim.ts:756-803: the player's boss killed or sent down for life
      --  ends the game at once.
      for G in Gang_Id loop
         if S.Gangs (G).Player and then Boss_Gone (S, G) then
            S.Game_Over := True;
         end if;
      end loop;
   end Tick;

   ---------------------------------------------------------------------
   --  Members
   ---------------------------------------------------------------------

   --  The gang's men who draw wages, in 1.2.91's gangMembers order: each
   --  crew's lieutenant and men, the pool, then the managers of the gang's
   --  premises in building order (world.ts:236-256; the boss draws none).
   type Member_Set is array (1 .. Max_Crews * 10 + Max_Pool + 64) of Integer_32;

   procedure Members (S : Population_State; G : Gang_Id;
                      List : out Member_Set; Count : out Integer) is
      Gang : Gang_Rec renames S.Gangs (G);
      procedure Add (P : Integer_32) is
      begin
         if P /= No_Id and then S.People (P).Status /= Dead and then Count < List'Last then
            Count := Count + 1;
            List (Count) := P;
         end if;
      end Add;
   begin
      List := [others => No_Id];
      Count := 0;
      for K in 1 .. Integer (Gang.Crew_Total) loop
         declare
            Crew : Crew_Rec renames S.Crews (Gang.Crews (K));
         begin
            Add (Crew.Lieutenant);
            for J in 1 .. Integer (Crew.Count) loop
               Add (Crew.Members (J));
            end loop;
         end;
      end loop;
      for K in 1 .. Integer (Gang.Pool_Count) loop
         Add (Gang.Pool (K));
      end loop;
      Add (Gang.Accountant);   --  v0.8.0 (world.ts:249)
      for B in Integer_32 range 0 .. S.Building_Count - 1 loop
         if S.Extra (B).Owner_Gang = G and then S.Extra (B).Manager /= No_Id then
            Add (S.Extra (B).Manager);
         end if;
      end loop;
   end Members;

   procedure Defect (S : in out Population_State; Person : Integer_32) is
      P : Person_Rec renames S.People (Person);
      G : constant Gang_Ref := P.Gang;
      K : Integer_32;
   begin
      if G = 0 then
         return;
      end if;
      P.Gang := 0;
      P.Loyalty := 50 * Loyalty_Per_Percent;
      P.Hostility := [others => -1];
      P.Fear := [others => -1];
      P.Opinion (G) := Long_Float'Min (-30.0, P.Opinion (G) - 30.0);
      if P.Kind = R_Lieutenant then
         P.Kind := R_Hood;
      end if;
      Hood.Population.Crews.Leave_Everything (S, G, Person);
      P.Team := No_Id;
      if P.Building /= No_Id then
         if S.Extra (P.Building).Manager = Person then
            S.Extra (P.Building).Manager := No_Id;
         end if;
         P.Building := No_Id;
      end if;
      if S.Gangs (G).Manager = Person then
         S.Gangs (G).Manager := No_Id;
      end if;
      --  A lieutenant walking out sends his crew back to the pool.
      K := 1;
      while K <= S.Gangs (G).Crew_Total loop
         if S.Crews (S.Gangs (G).Crews (Integer (K))).Lieutenant = Person then
            Hood.Population.Crews.Disband (S, S.Gangs (G).Crews (Integer (K)), False);
         else
            K := K + 1;
         end if;
      end loop;
   end Defect;

   procedure Shift_Hostility (P : in out Person_Rec; G : Gang_Id; By : Integer_32) is
   begin
      P.Hostility (G) := Integer_16 (Integer_32'Max (0, Integer_32'Min (255, Hostility_Of (P, G) + By)));
   end Shift_Hostility;

   ---------------------------------------------------------------------
   --  Week's end
   ---------------------------------------------------------------------

   Desertion_Loyalty : constant := 16 * Loyalty_Byte;   --  0x460300 step 8
   Half_Pay_Loyalty  : constant := 16 * Loyalty_Byte;
   No_Pay_Loyalty    : constant := 48 * Loyalty_Byte;

   --  economy.ts weeklyEconomy, its costs half: wages owed, paid in full,
   --  half or not at all as the safe allows, then each man's loyalty.
   procedure Pay_Wages (S : in out Population_State; C : Hood.City.City_State) is
      List  : Member_Set;
      Count : Integer;
      Owed, Paid, Wage_Bill, Paid_Wages, Closed : Integer_32;
      Half, None : Boolean;
   begin
      for G in Gang_Id loop
         if not S.Gangs (G).Eliminated then
            Members (S, G, List, Count);
            Wage_Bill := 0;
            for K in 1 .. Count loop
               Wage_Bill := Wage_Bill + S.People (List (K)).Pay;
            end loop;
            Closed := 0;
            for B in Integer_32 range 0 .. C.Building_Count - 1 loop
               if Live (C, B) and then S.Extra (B).Owner_Gang = G and then S.Extra (B).State = B_Ceased then
                  Closed := Closed + Hood.Population.Books.Carrying_Cost (S, C, B);
               end if;
            end loop;
            Owed := Wage_Bill + Closed;
            None := False;
            Half := False;
            if S.Gangs (G).Cash < Owed then
               if 2 * Integer_64 (S.Gangs (G).Cash) >= Integer_64 (Owed) then
                  Half := True;
               else
                  None := True;
               end if;
            end if;
            --  v0.8.0: wages and the ceased sites' upkeep make one bill,
            --  paid in full, half or not at all (economy.ts:151-200).
            Paid := (if None then 0 elsif Half then (Owed + 1) / 2 else Owed);
            Paid_Wages := (if None then 0 elsif Half then (Wage_Bill + 1) / 2 else Wage_Bill);
            Hood.Population.Books.Pay (S, G, Co_Wages, Paid_Wages);
            Hood.Population.Books.Pay (S, G, Co_Upkeep, Paid - Paid_Wages);
            S.Gangs (G).Books.Closed_Upkeep := S.Gangs (G).Books.Closed_Upkeep
              + Integer_32'Min (Paid - Paid_Wages, (if None then 0 elsif Half then (Closed + 1) / 2 else Closed));
            S.Gangs (G).Wages := Paid;
            S.Gangs (G).Wages_Owed := Owed;
            Hood.Population.Law.Pay_Retainers (S, G);  --  item 7: 0x75DA90, after wages
            for K in 1 .. Count loop
               declare
                  P : Person_Rec renames S.People (List (K));
                  Quote, Demand, Short, Ratio_100, Cut : Integer_32;
               begin
                  if Half or None then
                     Shift_Hostility (P, G, (if None then 32 else 8));
                     P.Loyalty := P.Loyalty - (if None then No_Pay_Loyalty else Half_Pay_Loyalty);
                  end if;
                  --  1.2.91 weekly wage: requote, ratchet,
                  --  judge the wage against the demand.
                  Quote := Wage_Quote (P, G);
                  Demand := Integer_32'Max (P.Demand, P.Pay);
                  if Demand + 20 < Quote then
                     Demand := Quote;
                  end if;
                  P.Demand := Demand;
                  Short := Demand - P.Pay;
                  if Short <= 0 then
                     P.Loyalty := Integer_32'Min (Loyalty_Full, P.Loyalty + 4 * Loyalty_Byte);
                  elsif Short > 20 then
                     --  100 x pay / demand compared with 76, 51, 26 and 1:
                     --  exact in whole numbers as 100 x pay against k x demand.
                     Ratio_100 := 100 * P.Pay;
                     Cut := (if Ratio_100 > 76 * Demand then 4
                             elsif Ratio_100 > 51 * Demand then 8
                             elsif Ratio_100 > 26 * Demand then 16
                             elsif Ratio_100 > Integer_32'Max (1, Demand) then 32
                             else 64);
                     P.Loyalty := Integer_32'Max (0, P.Loyalty - Cut * Loyalty_Byte);
                     Shift_Hostility (P, G, 4);
                  end if;
                  P.Loyalty := Integer_32'Max (0, Integer_32'Min (Loyalty_Full, P.Loyalty));
               end;
            end loop;
            --  Desertions.
            Members (S, G, List, Count);
            for K in 1 .. Count loop
               if S.People (List (K)).Loyalty <= Desertion_Loyalty then
                  Defect (S, List (K));
               end if;
            end loop;
         end if;
      end loop;
   end Pay_Wages;

   --  sim.ts:645-751 checkSuccession: a rival gang whose boss is dead or
   --  doing life is taken over by its best man (a free man first, then
   --  organisation + intelligence; lieutenants, crews, pool, managers),
   --  or is finished. A lieutenant heir's crew is disbanded and its first
   --  active man promoted. Then a rival with no men and too little left
   --  collapses.
   procedure Release_Holdings (S : in out Population_State; G : Gang_Id) is
   begin
      for B in Integer_32 range 0 .. S.Building_Count - 1 loop
         if S.Extra (B).Protect_Gang = G then
            S.Extra (B).Protect_Gang := 0;
            S.Extra (B).Protect_Weekly := 0;
         end if;
         if S.Extra (B).Owner_Gang = G then
            S.Extra (B).Owner_Gang := 0;
            S.Extra (B).Manager := No_Id;
            S.Extra (B).Is_HQ := False;
            S.City_Changed := True;
         end if;
      end loop;
   end Release_Holdings;
   --  execution.ts:262-271 (an illegal trade's ceasing follows below).

   procedure Check_Succession (S : in out Population_State; C : Hood.City.City_State) is
      List  : Member_Set;
      Count : Integer;
      Heir  : Integer_32;
      function Gone (P : Integer_32) return Boolean is
        (S.People (P).Status = Dead or else (S.People (P).Status = Jailed and then S.People (P).Jail_Weeks >= 999));
      function Free (P : Integer_32) return Boolean is (S.People (P).Status in Active | Beaten);
      function Score (P : Integer_32) return Integer is
        (Integer (S.People (P).Skills (Organization)) + Integer (S.People (P).Skills (Intelligence)));
      function Better (A, B : Integer_32) return Boolean is
        ((Free (A) and then not Free (B)) or else (Free (A) = Free (B) and then Score (A) > Score (B)));
      Lt_Of : Integer_32;
      Next  : Integer_32;
      Men   : Integer;
   begin
      for G in Gang_Id loop
         if not S.Gangs (G).Eliminated and then not S.Gangs (G).Player
           and then Gone (S.Gangs (G).Boss)
         then
            Members (S, G, List, Count);
            Heir := No_Id;
            for K in 1 .. Count loop
               if List (K) /= S.Gangs (G).Boss and then not Gone (List (K))
                 and then (Heir = No_Id or else Better (List (K), Heir))
               then
                  Heir := List (K);
               end if;
            end loop;
            if Heir = No_Id then
               S.Gangs (G).Eliminated := True;
               Release_Holdings (S, G);
            else
               if S.People (Heir).Building /= No_Id then
                  if S.Extra (S.People (Heir).Building).Manager = Heir then
                     S.Extra (S.People (Heir).Building).Manager := No_Id;
                  end if;
                  S.People (Heir).Building := No_Id;
               end if;
               Lt_Of := No_Id;
               for K in 1 .. Integer (S.Gangs (G).Crew_Total) loop
                  if S.Crews (S.Gangs (G).Crews (K)).Lieutenant = Heir then
                     Lt_Of := S.Gangs (G).Crews (K);
                  end if;
               end loop;
               if Lt_Of /= No_Id then
                  --  His old crew is disbanded and its first active man promoted.
                  Next := No_Id;
                  for K in 1 .. Integer (S.Crews (Lt_Of).Count) loop
                     if Next = No_Id and then S.Crews (Lt_Of).Members (K) /= No_Id
                       and then S.People (S.Crews (Lt_Of).Members (K)).Status = Active
                     then
                        Next := S.Crews (Lt_Of).Members (K);
                     end if;
                  end loop;
                  Hood.Population.Crews.Disband (S, Lt_Of, False);
                  Hood.Population.Crews.Leave_Everything (S, G, Heir);
                  if Next /= No_Id then
                     Hood.Population.Law.Promote_To_Lieutenant (S, C, G, Next);
                  end if;
               else
                  Hood.Population.Crews.Leave_Everything (S, G, Heir);
               end if;
               if S.Gangs (G).Manager = Heir then
                  S.Gangs (G).Manager := No_Id;
               end if;
               S.People (Heir).Kind := R_Boss;
               S.People (Heir).Team := No_Id;
               S.Gangs (G).Boss := Heir;
            end if;
         end if;
      end loop;
      --  A rival with no men and too little cash collapses (sim.ts:738-750;
      --  wealth approximated by cash, territory not counted: proposed).
      for G in Gang_Id loop
         if not S.Gangs (G).Eliminated and then not S.Gangs (G).Player then
            Members (S, G, List, Count);
            Men := 0;
            for K in 1 .. Count loop
               if not Gone (List (K)) and then List (K) /= S.Gangs (G).Boss then
                  Men := Men + 1;
               end if;
            end loop;
            if Men = 0 and then S.Gangs (G).Cash < 1_500 then
               S.Gangs (G).Eliminated := True;
               Release_Holdings (S, G);
            end if;
         end if;
      end loop;
   end Check_Succession;

   --  sim.ts: a damaged building whose repair week has come trades again.
   procedure Finish_Repairs (S : in out Population_State; C : Hood.City.City_State) is
      pragma Unreferenced (C);
   begin
      for B in Integer_32 range 0 .. S.Building_Count - 1 loop
         if S.Extra (B).State = B_Damaged and then S.Extra (B).Repair_Week >= 0
           and then S.Extra (B).Repair_Week <= S.Week
         then
            S.Extra (B).State := B_Trading;
            S.Extra (B).Repair_Week := -1;
            S.Extra (B).Repair_Cost := 0;
            S.City_Changed := True;
         end if;
      end loop;
   end Finish_Repairs;

   procedure Settle
     (S    : in out Population_State;
      C    : Hood.City.City_State;
      Main : in out Hood.Random.Mulberry) is
   begin
      for Stage in Settlement_Stage loop
         case Stage is
            when Orders_And_Jobs =>
               Hood.Population.Orders.Fail_Unfinished (S, C);
               --  item 7: sim.ts:502-507, then the lawyer's errands and
               --  the burning escapes (sim.ts:395)
               for P in Integer_32 range 0 .. S.Count - 1 loop
                  S.People (P).SO := SO_None;
                  if S.People (P).Status = Beaten then
                     S.People (P).Status := Active;
                  end if;
                  S.People (P).Beaten_Until := -1;
                  if S.People (P).Status /= Dead then
                     S.People (P).HP := Long_Float'Min (100.0, S.People (P).HP + 35.0);
                  end if;
               end loop;
               Hood.Population.Law.Settle_Jobs (S, C);
               Hood.Population.Damage.Settle_Escapes (S, C, Main);
            when Economy =>
               --  v0.8.0: economy.ts weeklyEconomy: every business's
               --  takings first (the market roll as before), then the bill.
               --  (The retainers are paid once, inside Pay_Wages after the
               --  wages, as 0x75DA90; v0.7.2 paid them a second time here.)
               Hood.Population.Books.Weekly_Income (S, C, Main);
               Pay_Wages (S, C);
            when Taxes =>
               Hood.Population.Books.Weekly_Taxes (S, C, Main);
            when Audits =>
               Hood.Population.Books.Settle_Audits (S);
            when Law =>
               Hood.Population.Law.Weekly_Law (S, C, Main);
            when Fbi =>
               Hood.Population.Fbi.Weekly (S, C, Main);
            when Command =>
               Hood.Population.Law.Rebuild_Command (S, C);
            when Succession =>
               Check_Succession (S, C);
            when End_Conditions =>
               for G in Gang_Id loop
                  if S.Gangs (G).Player and then Boss_Gone (S, G) then
                     S.Game_Over := True;
                  end if;
               end loop;
               Hood.Population.Books.Close_All (S);   --  sim.ts:412
            when Next_Week =>
               S.Week := S.Week + 1;
               Finish_Repairs (S, C);
               Hood.Population.Setup.Top_Up (S, C, Main);
               Hood.Population.Law.Replace_Police_Chief (S, C, Main);
               Hood.Population.Law.Weekly_Protection_Fear (S);
               S.Minute := 0;
               for G in Gang_Id loop
                  S.Gangs (G).Last_Purchases := S.Gangs (G).Purchases;
                  S.Gangs (G).Last_Protection := S.Gangs (G).Protection;
                  S.Gangs (G).Purchases := 0;
                  S.Gangs (G).Protection := 0;
                  S.Gangs (G).Other_Income := 0;
                  S.Gangs (G).Bribes := 0;
                  S.Gangs (G).Hires := 0;
               end loop;
               Hood.Population.Books.Open_All (S);   --  sim.ts:432
               Hood.Population.Orders.Rollover (S, C);
            when others =>
               null;  --  kept for the item that brings it
         end case;
      end loop;
      S.Phase := Planning;
   end Settle;

   procedure Finish
     (S    : in out Population_State;
      C    : in out Hood.City.City_State;
      Main : in out Hood.Random.Mulberry) is
   begin
      while S.Minute < Minutes_Per_Week and then not S.Game_Over loop
         Tick (S, C, Main);
      end loop;
      if S.Game_Over then
         S.Phase := Planning;  --  sim.ts finishGame: no settlement
         return;
      end if;
      Settle (S, C, Main);
   end Finish;

end Hood.Population.Week;
