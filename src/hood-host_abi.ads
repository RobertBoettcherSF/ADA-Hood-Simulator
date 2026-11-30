--  The integer-only interface between the Ada core and the browser host.
--  Every exported name starts with hs_ and is listed in build.sh.
with Interfaces;

package Hood.Host_ABI is

   use Interfaces;

   --  Error codes the host shows in the crash notice (all proposed).
   Error_Bounds           : constant := 1;  --  an index outside its table
   Error_Range            : constant := 2;  --  a value outside its range
   Error_Unexpected_State : constant := 3;  --  any other last-chance stop
   Error_Crash_Test       : constant := 4;  --  the Crash test button

   subtype Error_Code is Integer_32 range Error_Bounds .. Error_Crash_Test;

   --  Longest Ada file name kept for the crash notice.
   Max_File : constant := 64;

   function Build_Id return Integer_32
     with Export, Convention => C, External_Name => "hs_build_id";
   --  The build time as YYDDDHHMM (Europe/Berlin), from Hood.Version.

   function State_Hash return Unsigned_32
     with Export, Convention => C, External_Name => "hs_state_hash";
   --  Hood.World.Hash of the current world; 0 before hs_new_game.

   procedure New_Game
     (City_Seed, Auto_Seed : Unsigned_32; Blocks_X, Blocks_Y : Integer_32)
     with Export, Convention => C, External_Name => "hs_new_game";
   --  A new world. Seeds cross as 32-bit patterns (seeds above 2**31 are
   --  common). Sizes outside 8 .. 44 by 8 .. 35 blocks are clamped.

   Stream_Main  : constant := 1;  --  mulberry32 values (proposed numbers)
   Stream_Int   : constant := 2;  --  int (0, 99) on mulberry32
   Stream_Plan  : constant := 3;  --  city-plan LCG values
   Max_Draws    : constant := 1_000;

   function Rng_Value (Stream, Index : Integer_32) return Unsigned_32
     with Export, Convention => C, External_Name => "hs_rng_value";
   --  The Index-th value (1-based) of Stream, freshly seeded with the
   --  current world's city seed; 0 for an unknown stream or index.

   function Grid_W return Integer_32
     with Export, Convention => C, External_Name => "hs_grid_w";
   function Grid_H return Integer_32
     with Export, Convention => C, External_Name => "hs_grid_h";
   --  Cells across and down in the current world.

   function Cell_Kind (X, Y : Integer_32) return Integer_32
     with Export, Convention => C, External_Name => "hs_cell_kind";
   --  0 street, 1 block, -1 outside the matrix.

   Check_Count : constant := 9;

   function Check_Value (Id : Integer_32) return Integer_32
     with Export, Convention => C, External_Name => "hs_check_value";
   --  Number checks shown on the page (ids proposed):
   --  1 54 units in map units, 2 10.8 units (54/5), 3 distance (3, 4),
   --  4 distance (1, 1), 5 sin 45 degrees, 6 cos 0, 7 atan2 (1, 1),
   --  8 the cell of x = 54 units, 9 cells in the Large city; 0 otherwise.

   --  The city (step 3). Numbers of counts, tables and fields are all
   --  proposed; the page reads them through these functions only.

   function City_Hash return Unsigned_32
     with Export, Convention => C, External_Name => "hs_city_hash";
   function Structure_Hash return Unsigned_32
     with Export, Convention => C, External_Name => "hs_structure_hash";
   --  Hood.City.City_Hash and Structure_Hash of the current city; 0 before
   --  hs_new_game.

   Count_Blocks     : constant := 1;
   Count_Merged     : constant := 2;
   Count_Lots       : constant := 3;
   Count_Buildings  : constant := 4;   --  live ones
   Count_Blocks_X   : constant := 5;
   Count_Blocks_Y   : constant := 6;
   Count_HQ         : constant := 7;
   Count_Status     : constant := 8;
   Count_Retries    : constant := 9;
   Count_Class      : constant := 10;  --  + Building_Class'Pos
   Count_District   : constant := 20;  --  + District'Pos
   Count_Use        : constant := 30;  --  + Block_Use'Pos
   Count_Types_Used : constant := 40;
   Count_Edge       : constant := 41;
   Count_Rng_Low    : constant := 42;  --  simulation stream state after
   Count_Rng_High   : constant := 43;  --  the city, low and high 16 bits
   --  Item 4: people and the week
   Count_People     : constant := 50;
   Count_Next_Id    : constant := 51;
   Count_Week       : constant := 52;
   Count_Minute     : constant := 53;  --  0 .. 2,400 into the week
   Count_Phase      : constant := 54;  --  0 planning, 1 week running
   Count_Game_Over  : constant := 55;
   Count_Pop_Status : constant := 56;
   Count_Draws_Week : constant := 57;  --  draws of the week's walking
   Count_Setup_Low  : constant := 58;  --  stream state after the people,
   Count_Setup_High : constant := 59;  --  low and high 16 bits
   Count_M1_Low     : constant := 60;  --  stream state after minute 1 of
   Count_M1_High    : constant := 61;  --  week 1, low and high 16 bits
   Count_Walking    : constant := 62;
   Count_Role       : constant := 70;  --  + Role'Pos (18 roles)
   Count_Built_Class : constant := 90;  --  + Building_Class'Pos, as generated
   Count_Built_Types : constant := 99;  --  types in use, as generated
   --  Item 5: crews and orders
   Count_Orders      : constant := 63;  --  order slots in use
   Count_Last        : constant := 64;  --  last week's finished orders
   Count_Messages    : constant := 65;  --  the player's messages this week
   Count_City_Version : constant := 66; --  goes up when a building or block changes
   Count_Crews       : constant := 67;  --  crew slots in use
   Count_Player_Gang : constant := 68;
   Count_Avenue_Col  : constant := 100; --  + 0 .. 3: avenue columns (street names), -1 none
   Count_Avenue_Row  : constant := 104; --  + 0 .. 3: avenue rows
   --  Item 6
   Count_Cars        : constant := 108; --  the city's cars this minute
   Count_Fleet       : constant := 109; --  gang cars out of the garage
   Count_Trams       : constant := 110;
   Count_Cars_Halted : constant := 111;
   Count_Kerb        : constant := 112; --  walkers waiting at a kerb
   Count_Boardings   : constant := 113; --  gang-car boardings so far (a check)
   --  Item 7
   Count_Cases       : constant := 114; --  court cases on the books
   Count_Effect_Seq  : constant := 115; --  effects ever made (Table_Effect index = seq mod 256)
   Count_Fbi_Zeal    : constant := 116; --  -1 before the bureau takes an interest
   Count_Crimes      : constant := 117; --  crimes on file
   Count_Beaten_Week : constant := 118; --  v0.7.2 (proposed): knock-downs this week

   function City_Count (What : Integer_32) return Integer_32
     with Export, Convention => C, External_Name => "hs_count";
   --  The count numbered What in the current city; 0 for an unknown one.

   Table_Block    : constant := 1;
   Table_Lot      : constant := 2;
   Table_Building : constant := 3;
   Table_HQ       : constant := 4;  --  index 1 .. 4
   Table_Person   : constant := 5;  --  index 0 .. people - 1
   Table_Gang     : constant := 6;  --  index 1 .. 4
   Table_Crew     : constant := 7;  --  index gang, field 1 .. crew count
   Table_Pool     : constant := 8;  --  index gang, field 1 .. pool count
   Table_Premises : constant := 9;  --  index building: gang links
   --  Item 5
   Table_Crews    : constant := 10; --  index crew slot 0 .. 47
   Table_Gang_Crews : constant := 11; --  index gang: field 0 count, 1 .. 12 crew slots
   Table_Order    : constant := 12; --  index order slot 0 .. 511
   Table_Last     : constant := 13; --  index 0 .. last week's count - 1
   Table_Message  : constant := 14; --  index 1 .. messages: fields 0 kind, 1 .. 4 numbers
   Table_Preview  : constant := 15; --  index 0: the staged order (hs_order_preview)
   --  Item 7
   Table_Case     : constant := 16; --  index 1 .. 128
   Table_Job      : constant := 17; --  index 1 .. 8: the lawyers' errands
   Table_Effect   : constant := 18; --  index 0 .. 255, a ring
   Table_Crime    : constant := 19; --  v0.7.1: index 1 .. crimes on file (proposed)
   Table_Books    : constant := 20; --  v0.8.0: index gang 1 .. 4 (proposed)
   --  Books fields (v0.8.0, proposed): this week's; + F_Bk_Last for last week's
   F_Bk_Week : constant := 0;  F_Bk_Opening : constant := 1;  F_Bk_Closing : constant := 2;
   F_Bk_Legal : constant := 3;  F_Bk_Illegal : constant := 4;  F_Bk_Protection : constant := 5;
   F_Bk_Other : constant := 6;  F_Bk_Wages : constant := 7;  F_Bk_Purchases : constant := 8;
   F_Bk_Upkeep : constant := 9;  F_Bk_Tax : constant := 10;  F_Bk_Taxable : constant := 11;
   F_Bk_Risky : constant := 12;  F_Bk_Closed_Upkeep : constant := 13;  F_Bk_Campaign : constant := 14;
   F_Bk_Last : constant := 20;
   --  Crime fields (v0.7.1, proposed)
   F_Cr_Id : constant := 0;  F_Cr_Week : constant := 1;  F_Cr_Gang : constant := 2;
   F_Cr_Perp : constant := 3;  F_Cr_Kind : constant := 4;  F_Cr_Building : constant := 5;
   F_Cr_Victim : constant := 6;  F_Cr_Witnesses : constant := 7;  F_Cr_Reported : constant := 8;
   F_Cr_Charge : constant := 9;  F_Cr_Risk : constant := 10;  --  arrest risk x 1000, rounded
   F_Cr_Order : constant := 11;
   --  (Table_Crew and the gang's team fields read the gang's first crew.)

   --  Block fields
   F_GX : constant := 0;  F_GY : constant := 1;  F_District : constant := 2;
   F_Use : constant := 3;  F_Span_X : constant := 4;  F_Span_Y : constant := 5;
   F_Merged : constant := 6;  F_Land_Value : constant := 7;
   F_Squalor : constant := 8;  F_Content : constant := 9;  F_Rail : constant := 10;
   F_Landmark : constant := 11;  F_Name : constant := 12;  F_Module : constant := 13;
   F_Turn : constant := 14;  F_Center_X : constant := 15;  F_Center_Y : constant := 16;
   F_First_Lot : constant := 17;  F_Lots : constant := 18;  F_Plan_Value : constant := 19;
   --  Lot fields
   F_Lot_Block : constant := 0;  F_Lot_Index : constant := 1;  F_Lot_X : constant := 2;
   F_Lot_Y : constant := 3;  F_Lot_W : constant := 4;  F_Lot_H : constant := 5;
   F_Lot_Face : constant := 6;  F_Lot_Building : constant := 7;
   --  Building fields
   F_B_Lot : constant := 0;  F_B_Block : constant := 1;  F_B_Type : constant := 2;
   F_B_Class : constant := 3;  F_B_Storeys : constant := 4;  F_B_Trade : constant := 5;
   F_B_Removed : constant := 6;
   --  Headquarters fields
   F_HQ_Block : constant := 0;  F_HQ_Front : constant := 1;  F_HQ_Front_As : constant := 2;
   F_HQ_FX : constant := 3;  F_HQ_FY : constant := 4;
   F_P_Id : constant := 0;  F_P_Role : constant := 1;  F_P_Gang : constant := 2;
   F_P_Female : constant := 3;  F_P_Portrait : constant := 4;
   F_P_Pay : constant := 5;  F_P_Demand : constant := 6;  F_P_Loyalty : constant := 7;
   F_P_Team : constant := 8;  F_P_Building : constant := 9;  F_P_X : constant := 10;
   F_P_Y : constant := 11;  F_P_Walking : constant := 12;  F_P_Status : constant := 13;
   F_P_Hostility : constant := 14;  F_P_Fear : constant := 15;
   F_P_Name_Length : constant := 16;  F_P_Order : constant := 17;
   F_P_Weapon : constant := 18;   --  item 7: Firearm'Pos this minute, or -1
   F_P_HP : constant := 19;
   F_P_Wanted : constant := 60;  F_P_Bribed_By : constant := 61;  F_P_Employed_By : constant := 62;
   F_P_Jail_Weeks : constant := 63;  F_P_Street : constant := 64;  F_P_Retainer : constant := 65;
   F_P_Can_Bribe : constant := 66;  F_P_Can_Employ : constant := 67;  --  for the player's lawyer
   F_P_Suspicion : constant := 68;  F_P_Warrant : constant := 69;  F_P_Captured_By : constant := 70;
   F_P_Take_Week : constant := 71;  F_P_Take_Gross : constant := 72;  --  v0.8.0 (proposed)
   F_P_Take_Declared : constant := 73;  F_P_Can_Audit : constant := 74;
   F_P_Skill : constant := 20;    --  + Skill'Pos, half stars
   F_P_Opinion : constant := 40;  --  + gang 1 .. 4
   F_G_Colour : constant := 0;  F_G_Surname : constant := 1;  F_G_Player : constant := 2;
   F_G_Profile : constant := 3;  F_G_Boss : constant := 4;  F_G_Cash : constant := 5;
   F_G_Office : constant := 6;  F_G_Front : constant := 7;  F_G_Manager : constant := 8;
   F_G_Team : constant := 9;  F_G_Lieutenant : constant := 10;
   F_G_Crew_Count : constant := 11;  F_G_Pool_Count : constant := 12;
   F_G_Pistols : constant := 13;  F_G_Coupes : constant := 14;
   F_G_Crew_Pistols : constant := 15;  F_G_Crew_Coupes : constant := 16;
   F_G_Wages : constant := 17;  F_G_Eliminated : constant := 18;
   F_G_Heritage : constant := 19;
   F_G_Offered : constant := 20;  --  + gang 1 .. 4, Stance'Pos
   F_G_Crew_Total : constant := 30;  F_G_Purchases : constant := 31;
   F_G_Protection : constant := 32;  F_G_Last_Purchases : constant := 33;
   F_G_Last_Protection : constant := 34;  F_G_Committed : constant := 35;
   F_G_Speedsters : constant := 36;  F_G_Trucks : constant := 37;  --  item 6: in the gang's garage
   --  Item 7
   F_G_Evidence : constant := 38;  F_G_Suspicion : constant := 39;  F_G_Fbi : constant := 40;
   F_G_Bribes : constant := 42;  F_G_Prisoners : constant := 43;
   F_G_Payroll : constant := 44;  F_G_Hires : constant := 45;  F_G_Other_Income : constant := 46;
   F_G_Arms : constant := 50;  --  + Weapon_Kind'Pos, in the office
   F_G_Lawyer : constant := 56;  F_G_Lawyer_Free : constant := 57;  --  1 when he can take an errand
   F_G_Wages_Owed : constant := 58;  --  v0.7.1: owed at the last week's end (proposed)
   --  v0.8.0 (proposed)
   F_G_Accountant : constant := 59;  F_G_Accountant_Free : constant := 60;
   F_G_Evading : constant := 61;  F_G_Launder_Pool : constant := 62;
   F_G_Tax_Due : constant := 63;  F_G_Tax_Evaded : constant := 64;
   F_G_Audit_Target : constant := 65;  F_G_Audit_State : constant := 66;  --  0 none, 1 result, 2 failed
   F_G_Audit_Person : constant := 67;  F_G_Audit_Brought : constant := 68;
   F_G_Audit_Declared : constant := 69;  F_G_Uncovered : constant := 70;
   F_Pr_Owner_Gang : constant := 0;  F_Pr_Owner_Person : constant := 1;
   F_Pr_Manager : constant := 2;  F_Pr_Protect_Gang : constant := 3;
   F_Pr_Protect_Weekly : constant := 4;  F_Pr_Front_Of : constant := 5;
   F_Pr_Hides : constant := 6;  F_Pr_HQ : constant := 7;
   F_Pr_Protect_Base : constant := 8;  F_Pr_Collected : constant := 9;
   F_Pr_State : constant := 10;  --  v0.7.1: Building_State'Pos (proposed)
   F_Pr_Last_Profit : constant := 11;  F_Pr_Last_Gross : constant := 12;  --  v0.8.0 (proposed)
   F_Pr_Suspicion : constant := 13;
   --  Crew fields
   F_C_Id : constant := 0;  F_C_Gang : constant := 1;  F_C_Lieutenant : constant := 2;
   F_C_Count : constant := 3;  F_C_Pistols : constant := 4;  F_C_Coupes : constant := 5;
   F_C_Order_Count : constant := 6;  F_C_Time_Used : constant := 7;
   F_C_Name_First : constant := 8;  F_C_Men : constant := 9;  F_C_Members : constant := 10;
   F_C_Speedsters : constant := 11;  F_C_Trucks : constant := 12;  --  item 6
   F_C_Arms : constant := 13;  --  item 7: + Weapon_Kind'Pos
   F_C_Member : constant := 20;  --  + 1 .. 9
   F_C_Order : constant := 40;   --  + 1 .. 24, order slots
   --  Order fields
   F_O_Id : constant := 0;  F_O_Gang : constant := 1;  F_O_Crew : constant := 2;
   F_O_Kind : constant := 3;  F_O_State : constant := 4;  F_O_Manpower : constant := 5;
   F_O_Repeat : constant := 6;  F_O_Amount : constant := 7;  F_O_Level : constant := 8;
   F_O_Business : constant := 9;  F_O_Front : constant := 10;  F_O_PX : constant := 11;
   F_O_PY : constant := 12;  F_O_Has_Point : constant := 13;  F_O_Targets : constant := 14;
   F_O_Blocks : constant := 15;  F_O_Assigned : constant := 16;  F_O_Cursor : constant := 17;
   F_O_Completed : constant := 18;  F_O_Estimate : constant := 19;  F_O_Worked : constant := 20;
   F_O_Started : constant := 21;  F_O_Finished : constant := 22;  F_O_Crew_Size : constant := 23;
   F_O_Results : constant := 24;  F_O_Cost : constant := 25;
   F_O_Person_Target : constant := 26;  F_O_Public : constant := 27;  --  item 7
   F_O_Fail : constant := 30;     --  + 0 kind, 1 .. 4 numbers
   F_O_Waiting : constant := 35;  --  + 0 .. 4
   F_O_Miss : constant := 40;     --  + 0 .. 4
   F_O_Has_Time : constant := 45; --  preview: 1 when the crew has the time
   F_O_Staffing : constant := 46; --  preview: why it cannot be staffed, + 0 .. 3
   F_O_Target : constant := 100;  --  + 0 .. 63
   F_O_Block : constant := 200;   --  + 0 .. 15
   F_O_Person : constant := 220;  --  + 0 .. 9
   F_O_Result : constant := 300;  --  + 5 (k - 1) + 0 .. 4

   --  Item 7: case fields (Table_Case)
   F_K_Used : constant := 0;  F_K_Id : constant := 1;  F_K_Defendant : constant := 2;
   F_K_Gang : constant := 3;  F_K_Crime : constant := 4;  F_K_Judge : constant := 5;
   F_K_Da : constant := 6;  F_K_Witnesses : constant := 7;  F_K_Jurors : constant := 8;
   F_K_Weeks : constant := 9;  F_K_Status : constant := 10;  F_K_Judge_Bribed : constant := 11;
   F_K_Strength : constant := 12;  --  per cent
   F_K_Witness : constant := 20;  --  + 1 .. 4
   F_K_Juror : constant := 30;    --  + 1 .. 6
   --  Job fields (Table_Job)
   F_J_Used : constant := 0;  F_J_Gang : constant := 1;  F_J_Kind : constant := 2;
   F_J_Person : constant := 3;  F_J_Count : constant := 4;  F_J_Cursor : constant := 5;
   F_J_Phase : constant := 6;  F_J_Work_Left : constant := 7;
   F_J_Target : constant := 10;   --  + 1 .. 16
   F_J_Amount : constant := 30;   --  + 1 .. 16
   --  Effect fields (Table_Effect)
   F_E_Kind : constant := 0;  F_E_Minute : constant := 1;  F_E_From : constant := 2;
   F_E_To : constant := 3;  F_E_X : constant := 4;  F_E_Y : constant := 5;  F_E_A : constant := 6;

   function City_Get (Table, Index, Field : Integer_32) return Integer_32
     with Export, Convention => C, External_Name => "hs_get";
   --  One field of one row (positions in 1/256 m, booleans 0/1, missing
   --  ids -1); 0 for an unknown table, row or field.

   Layer_Blocks : constant := 1;  --  Block_Stride integers per block
   Layer_Lots   : constant := 2;  --  Lot_Stride integers per lot
   Layer_People : constant := 3;  --  People_Stride integers per person
   Layer_Cars   : constant := 4;  --  Car_Stride integers per city car (item 6)
   Layer_Fleet  : constant := 5;  --  Fleet_Stride integers per gang car
   Layer_Trams  : constant := 6;  --  Tram_Stride integers per tram
   Car_Stride   : constant := 6;
   --  x, y (1/256 m), heading (0 east, 1 south, 2 west, 3 north), truck,
   --  colour, halted
   Fleet_Stride : constant := 7;
   --  x, y (1/256 m), kind (0 speedster, 1 coupe, 2 truck), gang, crew
   --  slot, riders, heading (-1 standing)
   Tram_Stride  : constant := 6;
   --  x, y (1/256 m), direction x and y (1/256), whole body on the map, line
   Block_Stride : constant := 12;
   --  gx, gy, district, use, span x, span y, merged into, land value,
   --  squalor, content, rail, landmark
   Lot_Stride   : constant := 10;
   --  block, index, x, y, w, h (1/256 m), face, type, class, storeys
   People_Stride : constant := 5;
   --  x, y (1/256 m), role, gang (0 none), indoors (1 inside a building, 2 in a car
   --  and not walking, 3 out of sight: held, jailed, kidnapped or dead, 4 lying
   --  beaten in the street); refreshed by hs_new_game, hs_tick and
   --  hs_finish_week

   --  Item 4: one character of a person's name (Index 1 .. its length,
   --  F_P_Name_Length); 0 outside.
   function Name_Char (Person, Index : Integer_32) return Integer_32
     with Export, Convention => C, External_Name => "hs_name_char";

   --  Item 4: the people hashes (Hood.Population): 1 people, 2 positions,
   --  3 opinions, 4 names; item 5: 5 orders (FNV-1a over the used order
   --  slots: slot, number, kind, state, sites, done, results; proposed);
   --  0 before a city.
   function Population_Hash (Which : Integer_32) return Unsigned_32
     with Export, Convention => C, External_Name => "hs_population_hash";

   --  Item 4: the working week. hs_launch_week starts it from planning;
   --  hs_tick runs up to Minutes minutes and, at minute 2,400, the week's
   --  end, returning the minutes run; hs_finish_week runs the rest and the
   --  week's end.
   procedure Launch_Week
     with Export, Convention => C, External_Name => "hs_launch_week";
   function Tick (Minutes : Integer_32) return Integer_32
     with Export, Convention => C, External_Name => "hs_tick";
   procedure Finish_Week
     with Export, Convention => C, External_Name => "hs_finish_week";

   --  Item 5: orders and crew commands. An order is staged
   --  (hs_order_begin, then hs_order_add for each site, block, point or
   --  option), then previewed or issued; the reply's kind is returned and
   --  hs_reply reads its numbers (Hood.Population.Commands).
   procedure Order_Begin (Crew, Kind, Manpower : Integer_32)
     with Export, Convention => C, External_Name => "hs_order_begin";
   Add_Building : constant := 1;  Add_Block : constant := 2;  Add_Point : constant := 3;
   Add_Amount : constant := 4;  Add_Level : constant := 5;  Add_Business : constant := 6;
   Add_Front : constant := 7;  Add_Repeat : constant := 8;
   Add_Person : constant := 9;  Add_Public : constant := 10;  --  item 7: target person; a public crime
   procedure Order_Add (What, A, B : Integer_32)
     with Export, Convention => C, External_Name => "hs_order_add";
   function Order_Preview return Integer_32
     with Export, Convention => C, External_Name => "hs_order_preview";
   --  1 when the staged order could be drafted (Table_Preview), else 0.
   function Order_Issue return Integer_32
     with Export, Convention => C, External_Name => "hs_order_issue";
   Cmd_Cancel : constant := 1;  Cmd_Set_Pay : constant := 2;  Cmd_Sack : constant := 3;
   Cmd_Promote : constant := 4;  Cmd_Demote : constant := 5;  Cmd_Move_To_Crew : constant := 6;
   Cmd_Move_To_Pool : constant := 7;  Cmd_Repeat : constant := 8;
   Cmd_Buy_Vehicle : constant := 9;  --  A kind (0 speedster, 1 coupe, 2 truck), B crew slot or -1
   --  Item 7
   Cmd_Buy_Weapon : constant := 10;    --  A Weapon_Kind'Pos, B crew slot or -1
   Cmd_Street_Man : constant := 11;    --  A person to add (-1 clears the list)
   Cmd_Street_Point : constant := 12;  --  A, B: the point in 1/256 m
   Cmd_Street_Order : constant := 13;  --  A Street_Kind'Pos (1 .. 4), B target person
   Cmd_Lawyer_Job : constant := 14;    --  A Job_Kind'Pos, B target person
   Cmd_Cancel_Lawyer : constant := 15;
   Cmd_Evade_Tax : constant := 16;     --  v0.8.0: toggle (proposed)
   Cmd_Audit : constant := 17;         --  v0.8.0: A the person to audit (proposed)
   function Command (Cmd, A, B : Integer_32) return Integer_32
     with Export, Convention => C, External_Name => "hs_command";
   --  Cancel (order slot), Set_Pay (person, pay), Sack (person), Promote
   --  (person), Demote (crew slot), Move_To_Crew (person, crew slot),
   --  Move_To_Pool (person), Repeat (last week's index: given again as it
   --  was). Returns the reply kind.
   Reply_Kept_Count : constant := 5;  Reply_Slot : constant := 6;
   Reply_Kept : constant := 10;  --  + 0 .. 63
   function Reply_Get (Field : Integer_32) return Integer_32
     with Export, Convention => C, External_Name => "hs_reply";
   --  0 kind, 1 .. 4 its numbers, then the kept sites and the new slot.

   function Draw_Ptr (Layer : Integer_32) return Unsigned_32
     with Export, Convention => C, External_Name => "hs_draw_ptr";
   --  Address in linear memory of the layer's Integer_32 array (filled by
   --  hs_new_game; the people layer also by hs_tick and hs_finish_week); 0
   --  for an unknown layer.

   function Draw_Len (Layer : Integer_32) return Integer_32
     with Export, Convention => C, External_Name => "hs_draw_len";
   --  Number of integers in the layer.

   procedure Crash_Test (Code : Integer_32)
     with Export, Convention => C, External_Name => "hs_crash_test",
          No_Return;
   --  Stops on purpose. Codes outside Error_Code count as
   --  Error_Unexpected_State. In the browser the stop goes through the
   --  last-chance handler to the host's hs_host_error (code, line).

   function Error_File_Length return Integer_32
     with Export, Convention => C, External_Name => "hs_error_file_length";
   --  Length of the Ada file name of the last stop, 0 before any stop.

   function Error_File_Char (Index : Integer_32) return Integer_32
     with Export, Convention => C, External_Name => "hs_error_file_char";
   --  Character code at Index (1-based) of that file name, 0 outside it.

   function Pending_Code return Error_Code;
   --  The code the next last-chance stop reports.

   procedure Set_Error_File (Name : String)
     with Post => Error_File_Length = Integer_32 (Integer'Min (Name'Length, Max_File));
   --  Keeps up to Max_File characters of Name.

end Hood.Host_ABI;
