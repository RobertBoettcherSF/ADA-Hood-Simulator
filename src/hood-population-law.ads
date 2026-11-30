--  Item 7: crime, the police, the courts and the officials (1.2.91
--  events.ts recordCrime, aiStance.ts provoke, execution.ts killPerson,
--  knockDown, attitudes.ts blast fear, bureauViolence.ts, systems/law.ts,
--  officials.ts, economy.ts payOfficialRetainers), written fresh.
with Hood.City;
with Hood.Random;

package Hood.Population.Law with Preelaborate is

   Crime_Severity : constant array (Crime_Kind) of Integer_32 :=
     [C_Bribe => 1, C_Extort => 2, C_Intimidate => 2, C_Kidnap => 6, C_Raid => 5,
      C_Ambush => 8, C_Assault => 5, C_Smash_Up => 4, C_Torch => 7, C_Bomb => 9,
      C_Kill => 10, others => 8];
   --  constants.ts ORDERS severity; the street kinds 8 (events.ts:118-120).

   --  aiStance.ts INCIDENT_HOSTILITY.
   Hostility_Kill     : constant := 33;
   Hostility_Threaten : constant := 33;
   Hostility_Bomb     : constant := 100;
   Hostility_Burgle   : constant := 66;
   Hostility_Sabotage : constant := 12;
   Hostility_Abduct   : constant := 16;
   Hostility_Attacked : constant := 16;

   function On_Payroll (P : Person_Rec; G : Gang_Id) return Boolean is
     (P.Employed_By = G or else P.Quit_Payroll (G));
   --  payrollMark.ts onGangPayroll.

   procedure Record_Crime
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry;
      G : Gang_Id; Perp : Integer_32; Kind : Crime_Kind; X, Y : Long_Float;
      Building : Integer_32 := No_Id; Victim : Integer_32 := No_Id;
      Is_Public : Boolean := False; Severity : Integer_32 := -1);

   procedure Provoke (S : in out Population_State; Wronged : Gang_Ref; By : Gang_Ref; Amount : Integer_32);

   procedure Kill_Person
     (S : in out Population_State; C : Hood.City.City_State; P : Integer_32;
      Cause : Death_Cause; By : Gang_Ref := 0);
   procedure Knock_Down (S : in out Population_State; P : Integer_32);
   procedure Recover_Beaten (S : in out Population_State);
   procedure Note_Member_Loss (S : in out Population_State; G : Gang_Ref; Victim : Integer_32);
   procedure Local_Opinion
     (S : in out Population_State; X, Y, Radius : Long_Float; G : Gang_Id; Delta_V : Long_Float);
   procedure Squeal_If_Above_200
     (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id; Owner, B : Integer_32);
   procedure Blast_Fear
     (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id; B : Integer_32; Damage : Integer_32);
   --  attitudes.ts blastFear: fear round a building hit by the gang.
   procedure Blast_At_Victim
     (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id; Victim : Integer_32; Damage : Integer_32);
   --  attitudes.ts blastAtVictim: the same, round a person attacked.
   procedure Bureau_Violence (S : in out Population_State; G : Gang_Id; Victim : Integer_32);
   --  bureauViolence.ts respondToBureauViolence: an agent hurt brings the FBI down on the gang.
   procedure Forget_Witness (S : in out Population_State; G : Gang_Id; P : Integer_32);
   --  A frightened witness drops out of the gang's court cases.
   function Claims (S : Population_State; C : Hood.City.City_State; G : Gang_Id; Root : Integer_32) return Boolean;
   function Distance_To_Territory
     (S : Population_State; C : Hood.City.City_State; G : Gang_Id; X, Y : Long_Float) return Long_Float;

   procedure Replace_Lieutenant (S : in out Population_State; C : Hood.City.City_State; Slot : Integer_32);
   procedure Promote_To_Lieutenant
     (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id; P : Integer_32);

   --  Officials (officials.ts).
   function Bribe_Price (S : Population_State; P : Integer_32; G : Gang_Id) return Integer_32;
   function Retainer_Quote (S : Population_State; P : Integer_32; G : Gang_Id) return Integer_32;
   procedure Complete_Bribe
     (S : in out Population_State; G : Gang_Id; P : Integer_32; Paid : Integer_32; Ok : out Boolean);
   procedure Complete_Employment (S : in out Population_State; G : Gang_Id; P : Integer_32; Ok : out Boolean);
   procedure Pay_Retainers (S : in out Population_State; G : Gang_Id);

   --  The week's end.
   procedure Weekly_Law
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry);
   procedure Replace_Police_Chief
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry);
   procedure Weekly_Protection_Fear (S : in out Population_State);
   procedure Rebuild_Command (S : in out Population_State; C : Hood.City.City_State);
   function Police_Chief (S : Population_State) return Integer_32;

   --  The lawyer's errands (specialistJobs.ts): bribe an official, or put
   --  a policeman on the payroll. One errand per target, in the order given.
   type Queue_Result is (Q_Ok, Q_No_Lawyer, Q_Not_Eligible, Q_Price, Q_Full, Q_Already, Q_Audit_Reserved);
   function Eligible (S : Population_State; G : Gang_Id; Kind : Job_Kind; P : Integer_32) return Boolean;
   function Lawyer_Free (S : Population_State; G : Gang_Id) return Integer_32;
   --  availableSpecialist: the gang's lawyer if active and free, or No_Id.
   procedure Queue_Job
     (S : in out Population_State; G : Gang_Id; Kind : Job_Kind; Target : Integer_32; Result : out Queue_Result);
   procedure Cancel_Jobs (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id);
   function In_Meeting (S : Population_State; P : Integer_32) return Boolean;
   --  specialistParticipants and visit targets: the ambient walk leaves them.
   procedure Tick_Jobs
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry);
   procedure Settle_Jobs (S : in out Population_State; C : Hood.City.City_State);
   --  The chief in post: the last one created.

end Hood.Population.Law;
