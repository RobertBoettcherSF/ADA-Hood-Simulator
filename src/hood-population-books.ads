--  v0.8.0 (step 8a): the weekly books, business takings, taxes and the
--  accountant (1.2.91 finances.ts, systems/economy.ts trading half,
--  systems/taxes.ts and the audit of sim.ts settleAudits), written fresh in
--  the Standard rules; the other rules' variants are kept beside them.
with Hood.City;
with Hood.Random;

package Hood.Population.Books with Preelaborate is

   Income_Mult : constant Long_Float := 1.5;       --  constants.ts:512
   Economy_Mult : constant Long_Float := 1.0;      --  the campaign's normal economy (constants.ts:506)
   Levy_Percent : constant := 20;                  --  taxes.ts:80-86, the Standard levy
   Other_Tax_Rate : constant Long_Float := 0.24;   --  taxes.ts:24, other rules
   Pool_Step : constant := 1_000;                  --  taxes.ts:69-77
   Speakeasy_Weekly_Cases : constant := 40;        --  economy.ts:21 (stock is step 8b: dry)

   procedure Open (S : in out Population_State; G : Gang_Id);
   --  finances.ts openFinances: this week's books from the safe as it is.
   procedure Open_All (S : in out Population_State);
   procedure Close_All (S : in out Population_State);
   --  finances.ts closeFinances: this week's books into Last_Books.

   procedure Receive (S : in out Population_State; G : Gang_Id; Kind : Income_Kind; Amount : Integer_32);
   --  finances.ts receiveCash: into the safe and the books; all but legal
   --  income is risky.
   procedure Receive_Asset (S : in out Population_State; G : Gang_Id; Proceeds, Basis : Integer_32);
   --  finances.ts receiveAssetCash: 'other' income, taxable only above the basis.
   procedure Pay
     (S : in out Population_State; G : Gang_Id; Kind : Cost_Kind; Amount : Integer_32; Capital : Boolean := False);
   --  finances.ts payCash: out of the safe; a capital purchase or the tax
   --  is not set against the taxable profit.

   procedure Record_Takings (S : in out Population_State; P : Integer_32; Gross, Declared : Integer_32);
   --  finances.ts recordTakings: what P handled this week.
   function Skim (S : Population_State; P : Integer_32; G : Gang_Id; Gross : Integer_32) return Integer_32;
   --  What P turns in of Gross: the Standard greed skim (1.2.91 wage rules,
   --  the greed skim fraction), else finances.ts skimRate.

   function Accountant_Of (S : Population_State; G : Gang_Id) return Integer_32;
   --  specialists.ts availableSpecialist (accountant), or No_Id.

   procedure Weekly_Income
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry);
   --  economy.ts weeklyEconomy, its trading half: every owned business's
   --  takings, skimmed by its manager, booked before the wages.
   function Carrying_Cost (S : Population_State; C : Hood.City.City_State; B : Integer_32) return Integer_32;
   --  businessState.ts businessCarryingCost: a ceased site's weekly running cost.

   procedure Weekly_Taxes
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry);
   --  taxes.ts weeklyTaxes (settlement stage 2).
   procedure Settle_Audits (S : in out Population_State);
   --  sim.ts settleAudits (settlement stage 3).

   function Premises_Suspicion (S : Population_State; B : Integer_32) return Integer_32 is
     (if S.Extra (B).Discovered then 0 else Integer_32'Max (0, Integer_32'Min (255, S.Extra (B).Fbi_Suspicion)));
   --  fbi.ts:77-79 premisesSuspicion (Standard rules).

end Hood.Population.Books;
