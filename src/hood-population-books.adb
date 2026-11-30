with Hood.Floats;
with Hood.Population.Kit;

package body Hood.Population.Books is
   use Hood.Floats;
   use Hood.Population.Kit;

   ---------------------------------------------------------------------
   --  The ledger
   ---------------------------------------------------------------------

   procedure Open (S : in out Population_State; G : Gang_Id) is
   begin
      S.Gangs (G).Books :=
        (Week => S.Week, Opening => S.Gangs (G).Cash, Closing => S.Gangs (G).Cash, others => <>);
   end Open;

   procedure Open_All (S : in out Population_State) is
   begin
      for G in Gang_Id loop
         Open (S, G);
      end loop;
   end Open_All;

   procedure Close_All (S : in out Population_State) is
   begin
      for G in Gang_Id loop
         S.Gangs (G).Last_Books := S.Gangs (G).Books;
         S.Gangs (G).Last_Books.Closing := S.Gangs (G).Cash;
      end loop;
   end Close_All;

   procedure Book_Receipt
     (S : in out Population_State; G : Gang_Id; Kind : Income_Kind; Amount, Profit : Integer_32)
   is
      Gr : Gang_Rec renames S.Gangs (G);
   begin
      Gr.Cash := Gr.Cash + Amount;
      Gr.Books.Income (Kind) := Gr.Books.Income (Kind) + Amount;
      Gr.Books.Taxable := Gr.Books.Taxable + Profit;
      Gr.Books.Closing := Gr.Cash;
      --  the week's lines the panels and the Bureau read already
      case Kind is
         when In_Protection => Gr.Protection := Gr.Protection + Amount;
         when In_Other => Gr.Other_Income := Gr.Other_Income + Amount;
         when others => null;
      end case;
   end Book_Receipt;

   procedure Receive (S : in out Population_State; G : Gang_Id; Kind : Income_Kind; Amount : Integer_32) is
   begin
      Book_Receipt (S, G, Kind, Amount, Amount);
      if Kind /= In_Legal then
         S.Gangs (G).Books.Risky := S.Gangs (G).Books.Risky + Integer_32'Max (0, Amount);
      end if;
   end Receive;

   procedure Receive_Asset (S : in out Population_State; G : Gang_Id; Proceeds, Basis : Integer_32) is
   begin
      Book_Receipt (S, G, In_Other, Proceeds, Proceeds - Basis);
   end Receive_Asset;

   procedure Pay
     (S : in out Population_State; G : Gang_Id; Kind : Cost_Kind; Amount : Integer_32; Capital : Boolean := False)
   is
      Gr : Gang_Rec renames S.Gangs (G);
   begin
      Gr.Cash := Gr.Cash - Amount;
      Gr.Books.Costs (Kind) := Gr.Books.Costs (Kind) + Amount;
      if Kind /= Co_Tax and then not Capital then
         Gr.Books.Taxable := Gr.Books.Taxable - Amount;
      end if;
      Gr.Books.Closing := Gr.Cash;
      if Kind = Co_Purchases then
         Gr.Purchases := Gr.Purchases + Amount;
      end if;
   end Pay;

   procedure Record_Takings (S : in out Population_State; P : Integer_32; Gross, Declared : Integer_32) is
      M : Person_Rec renames S.People (P);
   begin
      if M.Take_Week /= S.Week then
         M.Take_Week := S.Week;
         M.Take_Gross := 0;
         M.Take_Declared := 0;
      end if;
      M.Take_Gross := M.Take_Gross + Gross;
      M.Take_Declared := M.Take_Declared + Declared;
   end Record_Takings;

   function Skim (S : Population_State; P : Integer_32; G : Gang_Id; Gross : Integer_32) return Integer_32 is
      M : Person_Rec renames S.People (P);
      Margin, Rate : Integer_32;
      F : Long_Float;
   begin
      if Gross <= 0 then
         return Gross;
      end if;
      if Standard_Rules then
         Margin := Hostility_Of (M, G) - Fear_Of (M, G);
         if Margin <= 64 or else M.Pay >= M.Demand then
            return Gross;
         end if;
         Rate := ((Margin + 256) / 2) mod 256;   --  in 256ths
         --  round (gross x (1 - rate / 256)), exact in whole numbers
         return Integer_32 ((Integer_64 (Gross) * Integer_64 (256 - Rate) * 2 + 256) / 512);
      end if;
      F := Min (0.4, Max (0.0, (60.0 - Long_Float (M.Loyalty) / Long_Float (Loyalty_Per_Percent)) / 260.0)
                       + Max (0.0, (3.0 - Stars (M, Organization)) * 0.02));
      return Round_Int (Long_Float (Gross) * (1.0 - F));
   end Skim;

   function Accountant_Of (S : Population_State; G : Gang_Id) return Integer_32 is
      A : constant Integer_32 := S.Gangs (G).Accountant;
   begin
      if A in 0 .. S.Count - 1 and then S.People (A).Kind = R_Accountant
        and then S.People (A).Gang = G and then S.People (A).Status = Active
      then
         return A;
      end if;
      return No_Id;
   end Accountant_Of;

   ---------------------------------------------------------------------
   --  Business takings
   ---------------------------------------------------------------------

   --  1.2.91 market-share table: the n-th same-type business of one gang.
   Market_Share : constant array (1 .. 40) of Integer_32 :=
     [100, 95, 90, 85, 80, 75, 71, 87, 83, 79, 76, 73, 70, 67, 65, 63, 61, 59, 58, 57,
      56, 55, 54, 53, 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37];

   function Market_Share_Factor (Owned : Integer_32) return Long_Float is
      F : Integer_32 := 100;
   begin
      if Owned <= 1 then
         return 1.0;
      end if;
      for I in 2 .. Integer (Integer_32'Min (Owned, 40)) loop
         F := Integer_32'Min (F, Market_Share (I));
      end loop;
      return Long_Float (F) / 100.0;
   end Market_Share_Factor;

   --  1.2.91 illegal-ratio table: an illegal trade's ratio by how many of it
   --  trade in the city, on curves 1 (slow), 2 (fast) and 3 (steep).
   type Ratio_Row is array (1 .. 3) of Integer_32;
   Illegal_Ratio : constant array (1 .. 27) of Ratio_Row :=
     [[270, 300, 350], [260, 280, 300], [250, 260, 250], [240, 240, 200], [230, 220, 150],
      [220, 200, 100], [210, 180, 90], [200, 160, 80], [190, 140, 70], [180, 120, 60],
      [170, 110, 50], [160, 100, 45], [150, 90, 40], [140, 80, 35], [130, 70, 30],
      [120, 60, 27], [110, 55, 25], [100, 50, 23], [90, 45, 21], [80, 40, 19],
      [70, 35, 17], [60, 30, 15], [50, 25, 13], [40, 20, 11], [30, 15, 9],
      [20, 10, 7], [10, 5, 5]];
   Reference_Count : constant := 4;

   function Curve (K : Type_Id) return Integer is
     (case K is
         when T_Speakeasy | T_Loan_Shark | T_Prize_Fight => 1,
         when T_Card_Games | T_Dice_Game | T_Gambling_Den | T_Grifters | T_Insider_Trading
            | T_Numbers_Racket | T_Teamsters => 2,
         when T_Casino => 3,
         when others => 0);

   function Saturation_Factor (K : Type_Id; Count : Integer_32) return Long_Float is
      Cv : constant Integer := Curve (K);
      function Row (N : Integer_32) return Long_Float is
        (Long_Float (Illegal_Ratio (Integer (Integer_32'Max (1, Integer_32'Min (27, N)))) (Cv)));
   begin
      if Cv = 0 then
         return 1.0;
      end if;
      return Min (1.5, Row (Integer_32'Max (1, Count)) / Row (Reference_Count));
   end Saturation_Factor;

   function Business_Profit
     (S : in out Population_State; C : Hood.City.City_State; B : Integer_32; Main : in out Hood.Random.Mulberry)
      return Integer_32
   is
      K : constant Type_Id := C.Buildings (B).Kind_Of;
      Blk : constant Integer_32 := C.Buildings (B).Block;
      G : constant Gang_Ref := S.Extra (B).Owner_Gang;
      M : constant Integer_32 := S.Extra (B).Manager;
      T : constant Long_Float := Long_Float (Type_Profit (K));
      Market, Location, Slum, Profit : Long_Float;
      N : Integer_32 := 0;
   begin
      if S.Extra (B).State /= B_Trading or else Class_Of (C, B) = Municipal then
         return 0;
      end if;
      Range_F (S, Main, 0.82, 1.2, Market);
      Location := 0.55 + S.Land (Blk) / 110.0;
      Slum := 1.0 - Min (0.35, Long_Float (C.Blocks (Blk).Squalor) / 220.0);
      Profit := T * (if T > 0.0 then Income_Mult else 1.0) * Economy_Mult * Market * Location * Slum;
      if K = T_Speakeasy then
         Profit := Profit * Min (1.0, 0.0 / Long_Float (Speakeasy_Weekly_Cases));   --  dry until step 8b
      end if;
      if G /= 0 and then M /= No_Id and then Profit > 0.0 then
         Profit := Profit * (0.45 + Stars (S.People (M), Business) * 0.16 + Stars (S.People (M), Organization) * 0.05);
      end if;
      if G /= 0 and then Profit > 0.0 then
         if Class_Of (C, B) = Illegal then
            for O in Integer_32 range 0 .. C.Building_Count - 1 loop
               if Live (C, O) and then C.Buildings (O).Kind_Of = K and then S.Extra (O).State = B_Trading then
                  N := N + 1;
               end if;
            end loop;
            Profit := Profit * Saturation_Factor (K, N);
         elsif Class_Of (C, B) in Commercial | Industrial then
            for O in Integer_32 range 0 .. C.Building_Count - 1 loop
               if Live (C, O) and then S.Extra (O).Owner_Gang = G and then C.Buildings (O).Kind_Of = K
                 and then S.Extra (O).State = B_Trading
               then
                  N := N + 1;
               end if;
            end loop;
            Profit := Profit * Market_Share_Factor (N);
         end if;
      end if;
      --  (a manager recalled to base takes nothing: Ada has no recall yet)
      return Round_Int (Profit);
   end Business_Profit;

   procedure Weekly_Income
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry)
   is
      G : Gang_Ref;
      M : Integer_32;
      Profit, Declared : Integer_32;
   begin
      for B in Integer_32 range 0 .. C.Building_Count - 1 loop
         if Live (C, B) then
            G := S.Extra (B).Owner_Gang;
            M := S.Extra (B).Manager;
            if G = 0 or else C.Buildings (B).Kind_Of = T_Rented_Rooms then
               --  (rented rooms' rent is step 8b: nothing is netted yet)
               S.Extra (B).Last_Profit := 0;
               S.Extra (B).Last_Gross := 0;
            else
               Profit := Business_Profit (S, C, B, Main);
               Declared := Profit;
               if M /= No_Id and then Profit > 0 then
                  Declared := Skim (S, M, G, Profit);
               end if;
               S.Extra (B).Last_Profit := Declared;
               S.Extra (B).Last_Gross := Profit;
               if M /= No_Id then
                  Record_Takings (S, M, Profit, Declared);
               end if;
               Receive (S, G, (if Class_Of (C, B) = Illegal then In_Illegal else In_Legal), Declared);
            end if;
         end if;
      end loop;
   end Weekly_Income;

   function Carrying_Cost (S : Population_State; C : Hood.City.City_State; B : Integer_32) return Integer_32 is
      K : constant Type_Id := C.Buildings (B).Kind_Of;
      Cl : constant Building_Class := Class_Of (C, B);
      Band : Integer_32;
      Base, Step : Integer_32;
   begin
      if S.Extra (B).Is_HQ or else K = T_Office or else Cl in Empty | Municipal then
         return 0;
      end if;
      --  1.2.91 running-cost table: base and step by size class, per band
      if K = T_Warehouse then
         Base := 120;  Step := 60;
      elsif Cl = Industrial then
         Base := 160;  Step := 80;
      elsif Cl = Tenement then
         Base := 140;  Step := 70;
      elsif Type_Storeys (K) >= 6 then
         Base := 200;  Step := 100;
      elsif Type_Storeys (K) >= 4 then
         Base := 100;  Step := 50;
      else
         Base := 40;  Step := 20;
      end if;
      Band := Integer_32 (Floor (S.Land (C.Buildings (B).Block) * 2.55)) / 16;
      Band := Integer_32'Max (0, Integer_32'Min (15, Band));
      return Base + Step * Band;
   end Carrying_Cost;

   ---------------------------------------------------------------------
   --  Taxes and the accountant
   ---------------------------------------------------------------------

   function Levy (R : Books_Rec) return Integer_32 is
      Income : Integer_64 := 0;
      Net : Integer_64;
   begin
      for K in Income_Kind loop
         Income := Income + Integer_64 (R.Income (K));
      end loop;
      Net := Income - Integer_64 (R.Costs (Co_Wages)) - Integer_64 (R.Costs (Co_Purchases))
        - Integer_64 (R.Costs (Co_Upkeep));
      return (if Net < 0 then 0 else Integer_32 (Levy_Percent * Net / 100));
   end Levy;
   --  taxes.ts:80-86, the Standard levy (trunc of a non-negative net).

   procedure Launder (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id; Acc : Integer_32) is
      Gr : Gang_Rec renames S.Gangs (G);
      Pool : Integer_32 := Gr.Launder_Pool;
      Rise : Integer_32;
   begin
      if Acc /= No_Id then
         Pool := Integer_32'Max
           (0, Pool - Integer_32 (Integer_64 (Integer_32'Max (0, Gr.Books.Income (In_Legal)))
                                  * Integer_64 (Int_Byte (Stars (S.People (Acc), Intelligence))) / 31));
      end if;
      Gr.Launder_Pool := Pool;
      Rise := (Pool - Pool_Step) / Pool_Step;   --  truncates toward zero, as C does
      if Rise <= 0 then
         return;
      end if;
      for B in Integer_32 range 0 .. C.Building_Count - 1 loop
         if Live (C, B) and then S.Extra (B).Owner_Gang = G and then S.Extra (B).State /= B_Destroyed then
            S.Extra (B).Fbi_Suspicion := Integer_32'Min (255, S.Extra (B).Fbi_Suspicion + Rise);
         end if;
      end loop;
   end Launder;
   --  taxes.ts:69-77 launderPool.

   procedure Weekly_Taxes
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry)
   is
      Acc, Tax, Legal, Capacity, Covered, Free_Cover, Evaded : Integer_32;
      Lucky : Boolean;
   begin
      for G in Gang_Id loop
         if not S.Gangs (G).Eliminated then
            declare
               Gr : Gang_Rec renames S.Gangs (G);
            begin
               Acc := Accountant_Of (S, G);
               Tax := (if Standard_Rules then Levy (Gr.Books)
                       else Round_Int (Long_Float (Integer_32'Max (0, Gr.Books.Taxable)) * Other_Tax_Rate));
               Legal := (if Gr.Last_Books.Week = S.Week - 1 then Integer_32'Max (0, Gr.Last_Books.Income (In_Legal))
                         else 0);
               Capacity := (if Acc = No_Id then 0
                            else Round_Int (Long_Float (Legal)
                                            * (0.1 + Stars (S.People (Acc), Intelligence) * 0.05)));
               Covered := Integer_32'Min (Gr.Uncovered_Tax, Capacity);
               Gr.Uncovered_Tax := Gr.Uncovered_Tax - Covered;
               Gr.Exposed_Tax := Integer_32'Max (0, Gr.Exposed_Tax - Covered);
               Free_Cover := Capacity - Covered;
               Evaded := 0;
               if Standard_Rules and then Acc /= No_Id and then (Gr.Evading_Tax or else not Gr.Player) then
                  Evaded := Integer_32 (Integer_64 (Tax) * Integer_64 (Int_Byte (Stars (S.People (Acc), Intelligence)))
                                        / 256);
                  Gr.Launder_Pool := Gr.Launder_Pool + Evaded;
               elsif Gr.Evading_Tax and then Acc /= No_Id then
                  Evaded := Integer_32'Min (Tax, Free_Cover);
                  if Capacity > 0 and then Evaded < Tax then
                     Chance_F (S, Main, 0.18, Lucky);
                     if Lucky then
                        Evaded := Evaded + Integer_32'Min (Tax - Evaded, Round_Int (Long_Float (Tax) * 0.3));
                     end if;
                  end if;
                  Gr.Uncovered_Tax := Gr.Uncovered_Tax + Integer_32'Max (0, Evaded - Free_Cover);
               end if;
               if Standard_Rules then
                  Launder (S, C, G, Acc);
               end if;
               Pay (S, G, Co_Tax, Tax - Evaded);
               Gr.Tax_Due := Tax;
               Gr.Tax_Evaded := Evaded;
            end;
         end if;
      end loop;
   end Weekly_Taxes;
   --  taxes.ts:16-57 (the accountants' tax records of the other rules are
   --  not kept: Ada plays the Standard rules).

   procedure Settle_Audits (S : in out Population_State) is
      T : Integer_32;
   begin
      for G in Gang_Id loop
         declare
            Gr : Gang_Rec renames S.Gangs (G);
         begin
            T := Gr.Audit_Target;
            Gr.Audit_State := Audit_None;
            if T /= No_Id then
               Gr.Audit_Target := No_Id;
               if not Gr.Audit_Done or else T not in 0 .. S.Count - 1 or else S.People (T).Status = Dead
                 or else S.People (T).Gang /= G or else Accountant_Of (S, G) = No_Id
               then
                  Gr.Audit_State := Audit_Failed;
                  if Gr.Player then
                     Log (S, (M_Audit_Failed, G, 0, 0, 0));
                     Report (S, G, (M_Audit_Failed, 0, 0, 0, 0));
                  end if;
               else
                  Gr.Audit_State := Audit_Result;
                  Gr.Audit_Person := T;
                  Gr.Audit_Brought := (if S.People (T).Take_Week = S.Week then S.People (T).Take_Gross else 0);
                  Gr.Audit_Declared := (if S.People (T).Take_Week = S.Week then S.People (T).Take_Declared else 0);
               end if;
            end if;
            Gr.Audit_Done := False;
         end;
      end loop;
   end Settle_Audits;
   --  sim.ts:511-532.

end Hood.Population.Books;
