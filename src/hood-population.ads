--  People, gangs and crews (DESIGN item 4): fixed arrays with counts, in
--  the order 1.2.91 creates them (citygen.ts:539-925). Every person keeps
--  the number 1.2.91 gives it (one counter shared with lots, buildings,
--  offices and crews), because walking spots and attitudes are computed
--  from it.
with Interfaces;
with Hood.City;
with Hood.Tables;
with Hood.Units;

package Hood.Population with Preelaborate is

   use Interfaces;
   use Hood.Tables;

   --  Caps (all proposed). Measured on seed 1932: Standard 8,479 people,
   --  Large 20,879.
   Max_People : constant := 24_576;
   Max_Pool   : constant := 64;   --  gang members waiting in the office
   Max_Sites  : constant := 512;  --  starting-racket choices per gang
   Gang_Count : constant := 4;
   --  Item 5 (all proposed): crews, orders and the week's messages.
   Max_Gang_Crews   : constant := 12;   --  constants.ts MAX_TEAMS
   Max_Crew_Members : constant := 9;    --  MAX_TEAM_SIZE 10, less the lieutenant
   Max_Crews        : constant := Max_Gang_Crews * Gang_Count;
   Max_Crew_Orders  : constant := 24;   --  orders one crew holds in a week
   Max_Orders       : constant := 512;  --  live orders of every gang
   Max_Targets      : constant := 64;   --  sites of one order
   Max_Order_Blocks : constant := 16;
   Max_Results      : constant := 64;   --  result lines of one order
   Max_Messages     : constant := 400;  --  the player's messages of a week (events.ts:44)

   No_Id : constant := Hood.City.No_Id;

   subtype Gang_Id is Integer_32 range 1 .. Gang_Count;
   subtype Gang_Ref is Integer_32 range 0 .. Gang_Count;  --  0 = none

   --  Loyalty in whole units: 255 units are one percent, so 1.2.91's byte
   --  steps (one byte = 100/255 %) are exact (proposed).
   Loyalty_Per_Percent : constant := 255;
   Loyalty_Full        : constant := 100 * Loyalty_Per_Percent;
   Loyalty_Start       : constant := 70 * Loyalty_Per_Percent;  --  citygen.ts:118
   Loyalty_Byte        : constant := 100;  --  units in one 1.2.91 loyalty byte

   --  Item 7: a person's state (1.2.91 Person.status, types.ts).
   type Status_Kind is (Active, Arrested, On_Trial, Jailed, Kidnapped, Beaten, Dead);

   type Skill_Set is array (Skill) of Integer_8;  --  half stars, 1 .. 10
   type Opinion_Set is array (Gang_Id) of Long_Float;  --  item 7: a float, as 1.2.91
   --  Item 7: hostility and fear per gang (attitudes.ts:65-86), each a
   --  byte; -1 holds the creation roll (Rolled_Hostility, Rolled_Fear).
   type Attitude_Set is array (Gang_Id) of Integer_16;
   type Gang_Flags is array (Gang_Id) of Boolean;
   No_Gangs : constant Gang_Flags := [others => False];

   --  Item 7: weapons (constants.ts:61-113 WEAPONS).
   type Weapon_Kind is (W_Pistol, W_Shotgun, W_Rifle, W_Tommy, W_Twin_Pistols, W_Explosives);
   subtype Firearm is Weapon_Kind range W_Pistol .. W_Twin_Pistols;
   type Weapon_Stock is array (Weapon_Kind) of Integer_32;
   No_Weapons : constant Weapon_Stock := [others => 0];
   Weapon_Cost  : constant array (Weapon_Kind) of Integer_32 := [100, 750, 750, 2_000, 3_000, 500];
   Weapon_Reach : constant array (Firearm) of Long_Float := [22.0, 22.0, 46.0, 38.0, 40.0];
   Weapon_Damage : constant array (Firearm) of Long_Float := [26.0, 60.0, 42.0, 52.0, 58.0];
   Weapon_Accuracy : constant array (Firearm) of Long_Float := [0.5, 0.62, 0.7, 0.66, 0.78];
   --  weapons.ts:9 UNARMED: close combat, 2 m, 10 damage, 0.65.

   --  Item 7: orders given in the street during the week (street.ts).
   type Street_Kind is (SO_None, SO_Kill, SO_Assault, SO_Tail, SO_Go_To);
   type Posture_Kind is (Standing, Kneeling, Down);
   type Fbi_Job_Kind is (J_None, J_Search, J_Raid, J_Arrest);

   type Person_Rec is record
      Id        : Integer_32;       --  1.2.91's number for the person
      Kind      : Role;
      Status    : Status_Kind;
      Female    : Boolean;
      Portrait  : Integer_8;        --  0 .. 23
      Skills    : Skill_Set;
      Gang      : Gang_Ref;
      Team      : Integer_32;       --  the crew's number, or No_Id
      Building  : Integer_32;       --  building index, or No_Id
      Pay       : Integer_32;
      Demand    : Integer_32;
      Loyalty   : Integer_32;       --  Loyalty_Per_Percent units
      Hostility : Attitude_Set := [others => -1];  --  item 7: per gang; -1 = as rolled
      Fear      : Attitude_Set := [others => -1];
      Opinion   : Opinion_Set;
      First     : Integer_16;       --  Name_Id
      Last      : Integer_16;
      Nick      : Integer_16;       --  Name_Id or No_Name
      X, Y      : Long_Float;       --  item 6: metres, as 1.2.91 holds them
      DX, DY    : Long_Float;       --  where he is walking to
      Walking   : Boolean;          --  he has a destination (1.2.91 dest)
      Halted    : Boolean;          --  item 6: waiting at a kerb or behind a car
      Path_Head : Integer_32;       --  item 6: first chunk of his route, or No_Id
      Path_Off  : Integer_32;       --  points already walked in that chunk
      Path_Len  : Integer_32;       --  points still ahead
      Order     : Integer_32;       --  item 5: the order slot he works, or No_Id
      In_Vehicle : Boolean;         --  item 6: riding in a gang car
      Vehicle   : Integer_32;       --  item 6: the fleet slot he rides in, or No_Id
      --  Item 7
      HP : Long_Float := 100.0;     --  100 at creation
      Wanted : Long_Float := 0.0;     --  0 .. 100
      Suspicion : Integer_32 := 0;     --  FBI crimeSuspicion (+0x7C)
      Warrant : Boolean := False;        --  fbiWarrant
      Jail_Weeks : Integer_32 := 0;
      Beaten_Until : Integer_32 := -1;    --  absolute minute, or -1
      Fire_Until : Integer_32 := -1;     --  under fire until (absolute minute), or -1
      Fire_By : Integer_32 := -1;     --  who shot at him (person index), or No_Id
      Bribed_By : Gang_Ref := 0;
      Employed_By : Gang_Ref := 0;       --  a policeman on a gang's payroll
      Retainer : Integer_32 := 0;
      Retainer_Short : Boolean := False;
      Quit_Payroll : Gang_Flags := No_Gangs;    --  payrollMark.ts: quit and will not go back
      Captured_By : Gang_Ref := 0;
      Died_Week : Integer_32 := -1;     --  or -1
      CC_On : Boolean := False;        --  in a close-combat exchange
      CC_Posture : Posture_Kind := Standing;
      CC_Turns : Integer_32 := 0;     --  turns lost
      CC_Stamina : Integer_32 := -1;     --  -1: not yet hit (15)
      CC_Blow : Boolean := False;        --  a last blow is kept
      CC_Minute, CC_Week : Integer_32 := -1;
      SO : Street_Kind := SO_None;
      SO_Target : Integer_32 := -1;     --  person index, or No_Id
      SO_X, SO_Y : Long_Float := 0.0;
      SO_Has_Pos : Boolean := False;
      SO_Bureau : Boolean := False;        --  bureauResponseApplied
      Agent_Zeal : Integer_32 := -1;     --  fbiAgentZeal, -1 not rolled
      Job : Fbi_Job_Kind := J_None;   --  fbiAssignment
      Job_Building : Integer_32 := -1;
      Job_Week : Integer_32 := -1;
      Job_Point : Integer_32 := -1;
      Job_Work : Long_Float := 0.0;     --  minutes left
      Escape : Integer_32 := -1;     --  incident slots (Hood.Population.Damage), or No_Id
      Shock : Integer_32 := -1;
      Response : Integer_32 := -1;
      --  v0.8.0: personTakings, the week's takings he handled (gross, declared)
      Take_Week : Integer_32 := -1;
      Take_Gross, Take_Declared : Integer_32 := 0;
   end record;

   type Person_Array is array (Integer_32 range 0 .. Max_People - 1) of Person_Rec;

   type Stance is (Alliance, Peace, Ceasefire, Aggression, War);
   type Stance_Set is array (Gang_Id) of Stance;
   type Member_List is array (1 .. Max_Pool) of Integer_32;
   type Site_List is array (1 .. Max_Sites) of Integer_32;
   type Crew_Slots is array (1 .. Max_Gang_Crews) of Integer_32;
   Max_Known : constant := 512;  --  item 7: rival men a gang has identified (proposed)
   type Known_List is array (1 .. Max_Known) of Integer_32;
   type Gang_Values is array (Gang_Id) of Integer_32;

   --  v0.8.0 (step 8a): a gang's weekly books (finances.ts FinanceReport):
   --  opened at the week's start, every cash change booked, closed at the
   --  week's end into Last_Books.
   type Income_Kind is (In_Legal, In_Illegal, In_Protection, In_Other);
   type Cost_Kind is (Co_Wages, Co_Purchases, Co_Upkeep, Co_Tax);
   type Income_Lines is array (Income_Kind) of Integer_32;
   type Cost_Lines is array (Cost_Kind) of Integer_32;
   type Books_Rec is record
      Week          : Integer_32 := 0;
      Opening       : Integer_32 := 0;
      Closing       : Integer_32 := 0;
      Income        : Income_Lines := [others => 0];
      Costs         : Cost_Lines := [others => 0];
      Taxable       : Integer_32 := 0;   --  taxableProfit
      Risky         : Integer_32 := 0;   --  riskyIncome
      Closed_Upkeep : Integer_32 := 0;   --  closedSiteUpkeep
      Campaign      : Integer_32 := 0;   --  campaignCost (politics, step 8b)
   end record;
   Audit_None : constant := 0;  Audit_Result : constant := 1;  Audit_Failed : constant := 2;

   type Gang_Rec is record
      Colour      : Integer_32;   --  0 red, 1 green, 2 blue, 3 orange
      Surname     : Integer_32;   --  Name_Id
      Heritage    : Heritage_Id;
      Player      : Boolean;
      Profile     : Integer_32;   --  rival profile row, or -1
      Boss        : Integer_32;   --  person index
      Cash        : Integer_32;
      Office      : Integer_32;   --  building index
      Front       : Integer_32;
      Manager     : Integer_32;   --  person index (the front's manager)
      Crew_Total  : Integer_32;   --  item 5: crews, 0 .. Max_Gang_Crews
      Crews       : Crew_Slots;   --  crew slots (S.Crews), oldest first
      Pool_Count  : Integer_32;
      Pool        : Member_List;
      Arms        : Weapon_Stock; --  item 7: in the office (was pistols only)
      Coupes      : Integer_32;
      Speedsters  : Integer_32;   --  item 6
      Trucks      : Integer_32;
      Offered     : Stance_Set;
      Known       : Stance_Set;
      Site_Count  : Integer_32;
      Sites       : Site_List;    --  starting-racket choices, in order
      Wages       : Integer_32;   --  paid at the last week's end
      Wages_Owed  : Integer_32 := 0;  --  v0.7.1: owed at the last week's end
      Eliminated  : Boolean;
      --  Item 5: this week's purchases and protection taken (finances
      --  opened at the week's end, 1.2.91 stage 16), and last week's.
      Purchases, Protection           : Integer_32;
      Other_Income : Integer_32 := 0;   --  item 7: hauls and ransoms this week ('other')
      Last_Purchases, Last_Protection : Integer_32;
      --  Item 7
      Evidence : Long_Float := 0.0;   --  0 .. 100
      Suspicion : Long_Float := 0.0;   --  0 .. 100
      Fbi_Total : Integer_32 := 0;   --  0 .. 255
      Fbi_Week_Rise : Integer_32 := 0;
      Fbi_Raid_Week : Integer_32 := -1;   --  the boss's case: the raid week, or -1
      Ai_Hostility : Gang_Values := [others => -1];  --  aiHostility, -1 unset
      Lawyer : Integer_32 := -1;   --  person index, or No_Id
      Bribes : Integer_32 := 0;   --  paid this week
      Hires : Integer_32 := 0;    --  policemen employed this week (tour capacity)
      Prisoner_Count : Integer_32 := 0;
      Prisoners : Member_List := [others => -1];
      Known_Men_Count : Integer_32 := 0;
      Known_Men : Known_List := [others => -1];   --  knownPeople (person indexes)
      Payroll_Count : Integer_32 := 0;
      Payroll : Member_List := [others => -1];  --  employedPoliceIds (person indexes)
      --  v0.8.0 (step 8a)
      Books, Last_Books : Books_Rec;
      Accountant : Integer_32 := -1;   --  person index, or No_Id
      Evading_Tax : Boolean := False;   --  evadingTax (the player's toggle)
      Launder_Pool : Integer_32 := 0;   --  launderPool: tax held back, not yet laundered
      Uncovered_Tax, Exposed_Tax : Integer_32 := 0;   --  the other rules' cover (unused in Standard)
      Tax_Due, Tax_Evaded : Integer_32 := 0;   --  the last levy and what was held back of it
      Audit_Target : Integer_32 := -1;   --  auditTargets: the man to audit, or No_Id
      Audit_Done : Boolean := False;   --  the accountant's visit was made this week
      Audit_State : Integer_32 := Audit_None;   --  auditResults: none, a result, or failed
      Audit_Person, Audit_Brought, Audit_Declared : Integer_32 := 0;
   end record;

   type Gang_Array is array (Gang_Id) of Gang_Rec;

   --  Item 7: a building's state (types.ts:404).
   type Building_State is (B_Trading, B_Ceased, B_Damaged, B_Destroyed, B_Empty);

   --  What step 4 adds to a building.
   type Building_Extra is record
      Owner_Gang    : Gang_Ref;
      Owner_Person  : Integer_32;  --  person index, or No_Id
      Manager       : Integer_32;
      Protect_Gang  : Gang_Ref;
      Protect_Weekly : Integer_32;
      Front_Of      : Integer_32;  --  an office: its front's index
      Hides         : Integer_32;  --  a front: its office's index
      Is_HQ         : Boolean;
      Protect_Base  : Integer_32;  --  item 5: the going rate
      Collected_Week : Integer_32; --  item 5: the week it last paid, or 0
      --  Item 7
      State : Building_State := B_Trading;
      Repair_Cost : Integer_32 := 0;
      Fire_Week : Integer_32 := -1;  --  or -1
      Repair_Week : Integer_32 := -1;  --  repairCompleteWeek, or -1
      Fire_Injured, Fire_Dead : Integer_32 := 0;
      Grievance : Long_Float := 0.0;
      Refusing : Boolean := False;
      Police_Guard : Boolean := False;     --  guardIds holds -1: a police watch
      Discovered : Boolean := False;     --  by the FBI
      Fbi_Raid_Week, Fbi_Closed_Week, Fbi_Searched_Week, Fbi_Found_Week : Integer_32 := -1;  --  or -1
      Extort_Refused : Gang_Flags := No_Gangs;
      Refused_Week : Integer_32 := -1;  --  a collection refused that week
      --  v0.8.0: lastProfit (what the manager turned in) and the gross behind it
      Last_Profit, Last_Gross : Integer_32 := 0;
      Fbi_Suspicion : Integer_32 := 0;   --  the premises' suspicion byte (taxes.ts:76)
   end record;

   type Extra_Array is array (Integer_32 range 0 .. Hood.City.Max_Buildings - 1) of Building_Extra;
   type Count_Array is array (Integer_32 range 0 .. Hood.City.Max_Blocks - 1) of Integer_32;

   type Phase_Kind is (Planning, Week_Running);

   ---------------------------------------------------------------------
   --  Item 5: crews (1.2.91 teams)
   ---------------------------------------------------------------------

   type Crew_Member_List is array (1 .. Max_Crew_Members) of Integer_32;
   type Crew_Order_List is array (1 .. Max_Crew_Orders) of Integer_32;

   type Crew_Rec is record
      Id          : Integer_32;   --  1.2.91's number (the shared counter)
      Gang        : Gang_Ref;     --  0: a free slot
      Lieutenant  : Integer_32;   --  person index
      Name_First  : Integer_32;   --  "First's Crew": the lieutenant's first name then
      Count       : Integer_32;
      Members     : Crew_Member_List;
      Arms        : Weapon_Stock; --  item 7 (was pistols only)
      Coupes      : Integer_32;
      Speedsters  : Integer_32;   --  item 6: bought for the crew
      Trucks      : Integer_32;
      Order_Count : Integer_32;
      Orders      : Crew_Order_List;  --  order slots, in the order given
      Time_Used   : Integer_32;   --  booked man-minutes (crewTime.ts)
   end record;

   type Crew_Array is array (Integer_32 range 0 .. Max_Crews - 1) of Crew_Rec;
   type Crew_Slots_All is array (1 .. Max_Crews) of Integer_32;

   ---------------------------------------------------------------------
   --  Item 5: orders (the peaceful ones)
   ---------------------------------------------------------------------

   type Order_Kind is
     (O_Buy, O_Set_Up, O_Run, O_Collect, O_Adjust, O_Donate, O_Clean_Up,
      O_Clear_Streets, O_Guard, O_Patrol, O_Explore, O_Recruit, O_Go_To,
      --  Item 7: minor and violent crimes (constants.ts:363-490)
      O_Bribe, O_Intimidate, O_Extort, O_Raid, O_Kidnap, O_Smash_Up,
      O_Assault, O_Torch, O_Bomb, O_Kill, O_Ambush);

   type Order_State is
     (Queued, Travelling, Waiting, Executing, Done, Failed, Cancelled);

   --  Why an order failed or what a line says; the page writes the words
   --  (web/src/orders.ts), the core keeps the numbers.
   type Line_Kind is
     (L_None,
      --  results
      L_Bought,            --  A building, B cost
      L_Opened,            --  A type
      L_New_Management,    --  A building
      L_Collected,         --  A building, B amount
      L_Refused_Pay,       --  A building, B owner person or -1
      L_Already_Paid,      --  A building
      L_Protection_Set,    --  A building, B amount
      L_Donated,           --  A building, B amount
      L_Cleaned_Up,        --  A building
      L_Cleared,           --  A building
      L_Looked_Over,       --  A building, B owner gang or 0, C payee gang or 0, D weekly
      L_Found_Hidden,      --  A front, B hidden building
      L_Nobody_Hiring,     --  A building, B elsewhere or -1
      L_Signed_On,         --  B count (to the pool)
      L_Nobody_Willing,
      L_Stood_Guard,       --  A building, B minutes
      L_Patrolled,         --  B blocks, C minutes
      L_Held,              --  B minutes
      L_Ran_Out,
      L_Continuing,        --  A order kind, B people left, C of
      --  fail reasons
      F_No_Site, F_Owned_Already, F_Not_For_Sale, F_Price, F_Not_Yours,
      F_No_Type, F_Illegal_Centre, F_Legal_Centre, F_City_Only, F_No_Front,
      F_Front_Taken, F_Fit_Out, F_Not_Your_Site, F_No_Hood_Free,
      F_No_Charity, F_No_Donation, F_Spare_Money, F_Clean_Up_Money,
      F_Streets_Not_Bribed, F_Site_Gone, F_Nobody_Left,
      F_Never_Started,     --  A wait-reason kind ('Pos), B, C its numbers
      F_Not_Enough_Time, F_Nothing_Came, F_Needs_People, F_Needs_Free,
      F_Target_Lost, F_Never_Started_Default,
      --  messages (report ())
      M_Acquired,          --  A building
      M_Opened,            --  A type
      M_Refused_Protection,--  A building
      M_Uncovered,         --  B hidden building
      M_Order_Failed,      --  A order kind, then the fail line in B .. D
      M_Order_Cut_Short,
      M_Queued_Waiting,    --  A order kind, B reason line
      --  Item 7 results (A, B: people, buildings, dollars as named)
      L_Took_Money,        --  A victim, B amount
      L_Refused_Money,     --  A victim
      L_Seen_Sense,        --  A person
      L_Not_Moved,         --  A person
      L_Pays_Already,      --  A building
      L_Not_Extortable,    --  A building
      L_Now_Pays,          --  A building, B weekly
      L_Refused_Protection,--  A building
      L_Raided,            --  A building, B haul
      L_Took_Prisoner,     --  A victim, B pocket money
      L_Got_Away,          --  A victim
      L_Wrecked,           --  A building
      L_No_Way_In,         --  A building
      L_Beaten_Dead,       --  A victim
      L_Beaten,            --  A victim
      L_Not_There,         --  A victim
      L_Torched,           --  A building
      L_Would_Not_Take,    --  A building
      L_Rubble,            --  A building
      L_Bomb_Early,
      L_Fists,             --  A victim
      L_Dead,              --  A victim
      L_Survived,          --  A victim
      L_Ambushed,          --  A victim
      L_Lawyer_Signed,     --  A person
      --  Item 7 fail reasons
      F_No_Target, F_Bribe_Money, F_Rivals_Only,
      F_Nothing_To_Take,   --  A building
      F_Raid_Botched,      --  A building
      F_No_Explosives,
      F_Target_Dead,       --  A victim
      F_Never_Found,       --  A victim (sim.ts:486-488)
      --  Item 7 messages
      M_Brought_In,        --  A victim
      M_Killed_Assault,    --  A victim
      M_Killed,            --  A victim
      M_Own_Bomb,          --  A person
      M_Found,             --  A hood, B target
      M_Told_Where,        --  A hood, B target
      M_Heard_Way,         --  A hood, B target
      M_Fbi_Warrant,       --  A person
      M_Fbi_Arrested,      --  A person, B crime kind
      M_Fbi_Came,          --  A person, B 0 resisted, 1 got away
      M_Arrested_By,       --  A person, B officer
      M_Resisted,          --  A person
      M_Broke_Away,        --  A person
      M_Picked_Up,         --  A person
      M_Owner_Refuses,     --  A owner
      M_Owner_Squealed,    --  A owner
      M_Squealed_Hoods,    --  A owner
      M_Stand_Trial,       --  A person, B crime kind
      M_Case_Dismissed,    --  A person
      M_Convicted,         --  A person
      M_Acquitted,         --  A person
      M_Fbi_Found_Op,      --  A building
      M_Fbi_Raided_Office, --  A arrests, B boss taken, C resisted, D got away
      M_Fbi_Closed,        --  A building, B arrests
      M_Crackdown,         --  A officers
      M_Spotted,           --  A man, B spotter or -1, C building or -1
      M_Fight_On,          --  A person
      M_Shot_Dead,         --  A victim, B shooter
      M_Wounded,           --  A victim, B shooter
      M_Office_Raided,     --  A building
      M_Bribe_Taken,       --  A official, B amount
      M_Bribe_Refused,     --  A official
      M_Employed,          --  A officer, B retainer
      M_Employ_Refused,    --  A officer
      M_Fire,              --  A building
      M_Blast,             --  A building
      M_Died_Escaping,     --  A person, B building
      M_Weapons_Bought,    --  A weapon, B count
      M_Beaten_Up,         --  A victim, B attacker
      M_Job_Done,          --  A job kind, B target
      M_Job_Failed,        --  A job kind, B target
      M_Missed,            --  A attacker, B target, C 0 fired, 1 swung
      M_Blow_Landed,       --  A attacker, B target, C posture after
      --  Item 7 week-log lines
      G_Arrested_For,      --  A person, B crime kind
      G_Squealed,          --  A owner, B gang
      G_Dismissed,         --  A person
      G_Convicted,         --  A person, B crime kind
      G_Acquitted,         --  A person
      G_Released,          --  A person
      G_Fbi_Wants,         --  A person, B gang
      G_Fbi_Arrested,      --  A person, B gang, C crime kind
      G_Fbi_Came,          --  A person, B gang, C 0 resisted, 1 got away
      G_Fbi_Case,          --  A gang
      G_Fbi_Raid_Office,   --  A gang, B arrests, C boss taken
      G_Fbi_Raided,        --  A building, B gang
      G_Fbi_To_Raid,       --  A building, B gang
      G_Crackdown,         --  A gang, B officers
      G_Fbi_Located,       --  A gang, B week
      G_Died,              --  A person, B how (Death_Cause'Pos), C gang or 0
      G_Wiped_Out,         --  A gang
      G_Took_Over,         --  A person, B gang
      G_Collapsed,         --  A gang, B blocks it held
      G_New_Chief,         --  A person
      G_Bribed,            --  A official, B gang
      G_Employed,          --  A officer, B gang
      G_New_Lieutenant,    --  A person, B gang
      --  v0.8.0
      L_Accountant_Signed, --  A person
      M_Audit_Failed);     --  the audit could not be completed

   type Line_Rec is record
      Kind       : Line_Kind;
      A, B, C, D : Integer_32;
   end record;
   No_Line : constant Line_Rec := (L_None, 0, 0, 0, 0);

   type Target_List is array (1 .. Max_Targets) of Integer_32;
   type Block_List is array (1 .. Max_Order_Blocks) of Integer_32;
   type Assigned_List is array (1 .. 10) of Integer_32;
   type Chase_Coords is array (1 .. 10) of Long_Float;
   type Line_List is array (1 .. Max_Results) of Line_Rec;

   Max_Halls : constant := 48;
   type Hall_List is array (1 .. Max_Halls) of Integer_32;

   type Order_Rec is record
      Id          : Integer_32;   --  1.2.91's number (the shared counter)
      Gang        : Gang_Ref;     --  0: a free slot
      Crew        : Integer_32;   --  crew slot
      Kind        : Order_Kind;
      State       : Order_State;
      Manpower    : Integer_32;
      Repeat      : Boolean;
      Amount      : Integer_32;   --  donate: dollars, -1 none
      Level       : Integer_32;   --  adjust: per cent of the going rate
      Business    : Integer_32;   --  set up: type id, -1 none
      Front       : Integer_32;   --  set up: front building, -1 none
      PX, PY      : Hood.Units.Units;  --  go to: the point
      Has_Point   : Boolean;
      Target_Count : Integer_32;
      Targets     : Target_List;  --  building indexes
      Block_Count : Integer_32;
      Blocks      : Block_List;   --  blocks picked
      Assigned_Count : Integer_32;
      Assigned    : Assigned_List;
      Cursor      : Integer_32;
      Completed   : Integer_32;
      Work_Left   : Integer_64;   --  micro-minutes (Work_Scale)
      Estimate    : Integer_32;   --  minutes
      Worked      : Integer_32;   --  standing orders: minutes on duty, -1 none
      Started     : Integer_32;   --  minute, -1 not yet
      Finished    : Integer_32;   --  minute, -1 not yet
      Crew_Size   : Integer_32;   --  reported crew size, -1 none
      Fail        : Line_Rec;     --  why it failed (or was cut short)
      Last_Miss   : Line_Rec;
      Waiting_For : Line_Rec;     --  dispatch wait reason
      Result_Count : Integer_32;
      Results     : Line_List;
      No_Car_Count : Integer_32;  --  item 6: men who gave up their seat
      No_Car      : Assigned_List;  --  (person indexes; transport.ts noCarIds)
      --  Item 7
      Target_Person : Integer_32 := No_Id;  --  person index
      Is_Public   : Boolean := False;
      Hunting     : Boolean := False;
      Hunt_Hall   : Integer_32 := No_Id;    --  building index
      Hunt_Leg    : Integer_32 := 0;        --  0 none, 1 near, 2 told, 3 press
      Has_Tip     : Boolean := False;
      Tip_X, Tip_Y : Long_Float := 0.0;
      Visited_Count : Integer_32 := 0;
      Visited     : Hall_List := [others => No_Id];
      Target_Paid : Boolean := False;
      --  Item 7: where each man in a car last planned his chase to
      --  (execution.ts chaseFrom); No_Id frees the place.
      Chase_Who   : Assigned_List := [others => No_Id];
      Chase_X, Chase_Y : Chase_Coords := [others => 0.0];
   end record;

   type Order_Array is array (Integer_32 range 0 .. Max_Orders - 1) of Order_Rec;
   type Message_Array is array (1 .. Max_Messages) of Line_Rec;

   Work_Scale : constant := 1_000_000;  --  micro-minutes in a minute

   ---------------------------------------------------------------------
   --  Item 6: the gangs' cars (1.2.91 vehicleFleet)
   ---------------------------------------------------------------------

   Max_Vehicles  : constant := 96;  --  every gang's cars at once (proposed)
   Max_Occupants : constant := 10;  --  the truck's seats

   type Vehicle_Kind is (V_Speedster, V_Coupe, V_Truck);
   type Occupant_List is array (1 .. Max_Occupants) of Integer_32;

   type Vehicle_Rec is record
      Used       : Boolean;
      Kind       : Vehicle_Kind;
      Gang       : Gang_Ref;
      Crew       : Integer_32;   --  crew slot, or No_Id
      Slot       : Integer_32;   --  the crew's car of that kind, 0 ..
      Key_Order  : Integer_32;   --  where 1.2.91's fleet record keeps it
      X, Y       : Long_Float;
      Driver     : Integer_32;   --  person index, or No_Id
      Occ_Count  : Integer_32;
      Occupants  : Occupant_List;
      Order      : Integer_32;   --  order slot, or No_Id
      Has_Dest   : Boolean;
      Dest_X, Dest_Y : Long_Float;
      Boarding   : Boolean;
      Returning  : Boolean;
      Idle_Since : Integer_32;   --  absolute minute, or -1
      Board_Since : Integer_32;  --  absolute minute, or -1
      Board_Wait : Integer_32;   --  minutes, or -1
   end record;

   type Vehicle_Array is array (Integer_32 range 0 .. Max_Vehicles - 1) of Vehicle_Rec;

   ---------------------------------------------------------------------
   --  Item 7: crimes, court cases, the week's log, lawyers' jobs, the
   --  emergencies' incidents and the page's effects
   ---------------------------------------------------------------------

   --  Why a man died (the week log's reason).
   type Death_Cause is
     (D_Beaten_By, D_Shot_On_Orders, D_Close_Combat_On_Orders, D_Own_Bomb,
      D_Botched_Kidnap, D_Shot_In_Street, D_Fire, D_Explosion, D_Shot_By_Police,
      D_Office_Defence, D_Ambushed);

   type Crime_Kind is
     (C_Bribe, C_Extort, C_Intimidate, C_Kidnap, C_Raid, C_Ambush, C_Assault,
      C_Street_Assault, C_Bomb, C_Kill, C_Street_Kill, C_Smash_Up, C_Torch,
      C_Shootout, C_Illegal_Business, C_Tax_Evasion, C_Racketeering);

   Max_Crimes    : constant := 4_096;  --  DESIGN 2.3 events ring (proposed)
   Max_Witnesses : constant := 8;
   type Witness_List is array (1 .. Max_Witnesses) of Integer_32;

   type Crime_Rec is record
      Id        : Integer_32;
      Week      : Integer_32;
      Gang      : Gang_Ref;
      Perp      : Integer_32;     --  person index
      Kind      : Crime_Kind;
      Building  : Integer_32;     --  or No_Id
      Victim    : Integer_32;     --  or No_Id
      Witness_Count : Integer_32;
      Witnesses : Witness_List;
      Risk      : Long_Float;     --  arrestRisk
      Reported  : Boolean;
      Charge    : Boolean;
      Order     : Integer_32;     --  order slot, or No_Id
   end record;
   type Crime_Array is array (1 .. Max_Crimes) of Crime_Rec;

   type Case_Status is (Awaiting, On_Trial_Now, Dismissed, Acquitted, Convicted);
   Max_Cases : constant := 128;  --  proposed
   type Juror_List is array (1 .. 6) of Integer_32;
   type Case_Witnesses is array (1 .. 4) of Integer_32;
   type Case_Rec is record
      Used      : Boolean := False;
      Id        : Integer_32 := 0;
      Defendant : Integer_32 := No_Id;
      Gang      : Gang_Ref := 0;
      Crime     : Crime_Kind := C_Racketeering;
      Judge, Da : Integer_32 := No_Id;
      Witness_Count : Integer_32 := 0;
      Witnesses : Case_Witnesses := [others => No_Id];
      Juror_Count : Integer_32 := 0;
      Jurors    : Juror_List := [others => No_Id];
      Weeks_To_Trial : Integer_32 := 0;
      Status    : Case_Status := Awaiting;
      Judge_Bribed : Boolean := False;
      Knows_Witnesses, Knows_Jurors : Boolean := False;
      Strength  : Long_Float := 0.0;
   end record;
   type Case_Array is array (1 .. Max_Cases) of Case_Rec;

   Max_Log : constant := 512;  --  DESIGN 2.3 week log (proposed)
   type Log_Array is array (1 .. Max_Log) of Line_Rec;

   --  A lawyer's errand (specialistJobs.ts): bribe officials or employ police.
   type Job_Kind is (J_Bribe_Officials, J_Employ_Police, J_Audit);  --  v0.8.0: the accountant's audit
   type Job_Phase is (Jp_Travelling, Jp_Working);
   Max_Job_Targets : constant := 16;
   type Job_Targets is array (1 .. Max_Job_Targets) of Integer_32;
   type Job_Rec is record
      Used      : Boolean := False;
      Gang      : Gang_Ref := 0;
      Kind      : Job_Kind := J_Bribe_Officials;
      Person    : Integer_32 := No_Id;   --  the lawyer
      Count     : Integer_32 := 0;
      Targets   : Job_Targets := [others => No_Id];
      Amounts   : Job_Targets := [others => 0];
      Cursor    : Integer_32 := 0;
      Phase     : Job_Phase := Jp_Travelling;
      Work_Left : Long_Float := 0.0;     --  minutes
   end record;
   Max_Jobs : constant := 16;  --  proposed
   type Job_Array is array (1 .. Max_Jobs) of Job_Rec;

   --  Emergencies (buildingEmergency.ts): who escapes, who reacts, who answers.
   type Incident_Kind is (I_Escape, I_Shock, I_Response);
   type Incident_Rec is record
      Used     : Boolean := False;
      Kind     : Incident_Kind := I_Escape;
      Person   : Integer_32 := No_Id;
      Building : Integer_32 := No_Id;
      Fatal    : Boolean := False;
      Week     : Integer_32 := 0;
      Start    : Long_Float := 0.0;        --  minute of the week (fractions kept)
      Until_M  : Long_Float := 0.0;
      Arrived  : Integer_32 := 0;          --  responder: minute he got there
      Stage    : Integer_32 := 0;          --  responder: 0 approaching, 1 working, 2 returning
      Role_Of  : Integer_32 := 0;          --  responder: 0 police, 1 fireman, 2 reporter
      Gang     : Gang_Ref := 0;            --  escape: the culprit's gang
      Perp     : Integer_32 := No_Id;      --  escape: the culprit
      AX, AY   : Long_Float := 0.0;        --  escape: door; shock: to; responder: target
      BX, BY   : Long_Float := 0.0;        --  escape: pavement; shock: resume; responder: home
      EX, EY   : Long_Float := 0.0;        --  escape: end
      Resume   : Boolean := False;         --  shock: he had somewhere to go
   end record;
   Max_Incidents : constant := 64;  --  proposed
   type Incident_Array is array (1 .. Max_Incidents) of Incident_Rec;

   --  What the page draws for a moment: shots, falls, fires, blasts, throws.
   type Effect_Kind is (E_Shot, E_Hit, E_Death, E_Fire, E_Explosion, E_Throw, E_Blow);
   type Effect_Rec is record
      Kind   : Effect_Kind := E_Shot;
      Minute : Integer_32 := 0;   --  absolute minute
      From, To : Integer_32 := No_Id;  --  people
      X, Y   : Long_Float := 0.0;
      A      : Integer_32 := 0;   --  weapon, building, ...
   end record;
   Max_Effects : constant := 256;  --  a ring (proposed)
   type Effect_Array is array (0 .. Max_Effects - 1) of Effect_Rec;

   type Block_Floats is array (Integer_32 range 0 .. Hood.City.Max_Blocks - 1) of Long_Float;

   type Population_State is record
      Count     : Integer_32;
      Next_Id   : Integer_32;   --  1.2.91's shared counter
      Status    : Integer_32;   --  Status_Ok or Status_Full
      People    : Person_Array;
      Gangs     : Gang_Array;
      Extra     : Extra_Array;
      Trading   : Count_Array;  --  trading lots per block
      Phase     : Phase_Kind;
      Week      : Integer_32;
      Minute    : Integer_32;   --  0 .. Minutes_Per_Week
      Game_Over : Boolean;      --  the player's boss is gone
      Rng_After_Setup : Unsigned_32;
      Rng_After_Minute_1 : Unsigned_32;
      Draws_This_Week : Integer_32;
      Beaten_This_Week : Integer_32;  --  v0.7.2 (proposed): knock-downs since the week began
      --  Item 5
      Building_Count : Integer_32;  --  the city's, for loops over Extra
      Crews          : Crew_Array;
      Orders         : Order_Array;
      Last_Count     : Integer_32;  --  last week's finished orders
      Last_Week      : Order_Array; --  copies, as 1.2.91 lastWeekOrders
      Message_Count  : Integer_32;
      Messages       : Message_Array;  --  the player's, this week
      City_Changed   : Boolean;     --  a building or block changed: the page refills its lots
      --  Item 6
      Fleet_Count    : Integer_32;  --  slots in use or once used
      Fleet          : Vehicle_Array;
      --  Item 7
      Land           : Block_Floats;   --  land value, as 1.2.91's float
      Heat           : Block_Floats;   --  crimeHeat
      Fbi_Zeal       : Integer_32 := -1;
      Crackdown_Due  : Boolean := False;
      Crime_Seq      : Integer_32 := 0;
      Crime_Count    : Integer_32 := 0;
      Crimes         : Crime_Array;
      Court_Seq      : Integer_32 := 0;
      Cases          : Case_Array;
      Log_Count      : Integer_32 := 0;
      Log            : Log_Array;      --  this week's log
      Last_Log_Count : Integer_32 := 0;
      Last_Log       : Log_Array;      --  last week's, for the report
      Jobs           : Job_Array;
      Incidents      : Incident_Array;
      Effect_Seq     : Integer_32 := 0;
      Effects        : Effect_Array;
      Message_Seq    : Integer_32 := 0;   --  messages ever posted
   end record;

   Status_Ok   : constant := 0;
   Status_Full : constant := 1;

   Minutes_Per_Day  : constant := 480;   --  8:00 to 16:00
   Days_Per_Week    : constant := 5;
   Minutes_Per_Week : constant := Minutes_Per_Day * Days_Per_Week;

   --  Names.
   Max_Name : constant := 64;
   function Full_Name_Length (P : Person_Rec) return Integer_32;
   function Full_Name_Char (P : Person_Rec; Index : Integer_32) return Character
     with Pre => Index in 1 .. Full_Name_Length (P);
   --  "First Last", or "First "Nick" Last" for a boss.

   --  Attitudes toward a gang as 1.2.91 rolls them at creation
   --  (attitudes.ts:47-62): from the person's number, not the stream.
   function Rolled_Hostility (Id : Integer_32; Kind : Role; Gang : Gang_Id) return Integer_32;
   function Rolled_Fear (Id : Integer_32; Kind : Role; Gang : Gang_Id) return Integer_32;
   function Hostility_Of (P : Person_Rec; Gang : Gang_Id) return Integer_32;
   function Fear_Of (P : Person_Rec; Gang : Gang_Id) return Integer_32;

   function Wage_Quote (P : Person_Rec; Gang : Gang_Id) return Integer_32;
   --  The weekly asking wage (1.2.91 weekly wage rules).

   function Pay_Demand (P : Person_Rec; As : Role) return Integer_32;
   --  A recruit's demand (citygen.ts:143-151).

   --  Hashes (FNV-1a, four little-endian bytes per value; all proposed).
   function People_Hash (S : Population_State; C : Hood.City.City_State) return Unsigned_32;
   --  Per person in number order: number, role, gang or -1, female,
   --  portrait, eleven skills in half stars, pay, demand, loyalty units,
   --  crew number or -1, rank of the building among live buildings or -1.
   function Position_Hash (S : Population_State) return Unsigned_32;
   --  Per person: number, x and y in 1/256 m.
   function Opinion_Hash (S : Population_State) return Unsigned_32;
   --  Per person: number, opinion of gangs 1 .. 4.
   function Name_Hash (S : Population_State) return Unsigned_32;
   --  Per person: number, name length, then one byte per character.

   function Block_Rect_X (B : Hood.City.Block_Rec) return Integer_32 is (B.GX * 54 + 10);
   function Block_Rect_Y (B : Hood.City.Block_Rec) return Integer_32 is (B.GY * 54 + 10);
   function Block_Rect_W (B : Hood.City.Block_Rec) return Integer_32 is (B.Span_X * 54 - 20);
   function Block_Rect_H (B : Hood.City.Block_Rec) return Integer_32 is (B.Span_Y * 54 - 20);
   --  The block inside its streets: 54 m cells, 14 m streets, 3 m inset
   --  (cityLayout.ts:20-25), in whole metres.

   procedure Pavement (B : Hood.City.Block_Rec; N : Integer_32; X, Y : out Long_Float);
   --  The spot number N on the pavement round B (cityLayout.ts:36-41).

   function Block_At (C : Hood.City.City_State; GX, GY : Integer_32) return Integer_32;
   --  The block (its merged site if merged) at a grid cell, or No_Id.
   function Has_Footway (C : Hood.City.City_State; B : Integer_32) return Boolean;
   function Live (C : Hood.City.City_State; B : Integer_32) return Boolean is
     (B in 0 .. C.Building_Count - 1 and then not C.Buildings (B).Removed);
   function Class_Of (C : Hood.City.City_State; B : Integer_32) return Building_Class is
     (Type_Class (C.Buildings (B).Kind_Of));

   procedure Count_Trading (S : in out Population_State; C : Hood.City.City_State);
   --  Trading lots per block (every standing building but empty land).

end Hood.Population;
