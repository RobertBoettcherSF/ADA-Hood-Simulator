--  Item 7: the Bureau (1.2.91 systems/fbi.ts in its Standard rules),
--  written fresh: the week's zeal, warrants, suspicion and crackdowns,
--  the agents' searches and raids during the week, and arrests.
with Hood.City;
with Hood.Random;

package Hood.Population.Fbi with Preelaborate is

   Search_Minutes : constant := 20;
   Raid_Minutes   : constant := 10;
   Arrest_Squad   : constant := 8;
   Case_Threshold : constant := 200;
   Evade_Tax_Suspicion : constant := 10;
   Crackdown_Payroll : constant := 100;
   Racket_Suspicion : constant := 20;
   Racket_Investigation_Bar : constant := 180;
   Raid_Manager_Bar : constant := 63;
   Heavy_Crime_Suspicion : constant := 59;
   Member_Warrant_Bar : constant := 200;
   Arrest_Group_Metres : constant Long_Float := 26.0;
   Raid_Reach : constant Long_Float := 12.0;

   Crime_Row_Suspicion : constant array (Crime_Kind) of Integer_32 :=
     [C_Bribe | C_Extort | C_Intimidate => 20, C_Kidnap => 60, C_Raid => 40,
      C_Ambush => 100, C_Assault | C_Street_Assault => 40, C_Bomb => 80,
      C_Kill | C_Street_Kill => 100, C_Smash_Up => 60, C_Torch => 80, others => 0];

   type Arrest_Outcome is (Arrested, Resists, Breaks_Away);

   procedure Arrest_Contest
     (S : in out Population_State; Main : in out Hood.Random.Mulberry; P : Integer_32;
      Edge : Integer_32; Outcome : out Arrest_Outcome);
   function Arrest_Edge (Squad, Team : Integer_32) return Integer_32 is
     (if Squad - 1 > Team + 1 then 64 elsif Team + 1 > Squad + 3 then -64 else 0);

   procedure Street_Arrest
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry;
      Officer, P : Integer_32; Outcome : out Arrest_Outcome);
   --  fbi.ts streetArrest: by a policeman or an agent.

   procedure Weekly
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry);
   --  weeklyFbi (stage 5).

   procedure Tick
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry);
   --  tickFbi: every 30 minutes the agents are sent out; then each one
   --  walks to his site, works and searches or raids.

   function Busy (P : Person_Rec) return Boolean is (P.Job /= J_None);

   function Headquarters (S : Population_State; C : Hood.City.City_State; G : Gang_Id) return Integer_32;
   --  The gang's standing headquarters, or No_Id.

end Hood.Population.Fbi;
