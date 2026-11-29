--  Item 7: weapons, street fighting, close combat, office defence, street
--  orders and what a man can see (1.2.91 weapons.ts, systems/combat.ts,
--  closeCombat.ts with data/cart.ts, fireRoll.ts, officeDefence.ts,
--  systems/street.ts, streetPursuit.ts, the sight rules of
--  systems/sightings.ts), written fresh.
with Hood.City;
with Hood.Random;

package Hood.Population.Fights with Preelaborate is

   No_Weapon : constant := -1;

   procedure Allocate (S : Population_State; C : Hood.City.City_State);
   --  allocateWeapons: this minute's guns, best first to the busiest and
   --  best shots of each stock (a crew's, else the gang's).
   function Weapon_Of (P : Integer_32) return Integer_32;
   --  Firearm'Pos of his gun this minute, or No_Weapon.
   function Reach (P : Integer_32) return Long_Float;
   --  His weapon's range, or 2 m bare-handed.

   function Fire_Rate (W : Integer_32) return Integer_32 is
     (if W = Firearm'Pos (W_Tommy) then 3 else 1);

   procedure Fire_Roll
     (S : in out Population_State; Main : in out Hood.Random.Mulberry; A, B : Integer_32;
      W : Integer_32; Metres : Long_Float; Shots : Integer_32; Hit, Kills : out Boolean);
   --  fireRoll.ts: the 1.2.91 gunfire roll.

   procedure Exchange
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry;
      A, B : Integer_32; Shots : Integer_32 := 1);
   --  combat.ts exchange: one attack of A on B.

   procedure Keep_Contact_Distance (S : in out Population_State; A, Target : Integer_32);
   --  execution.ts keepContactDistance for one man.

   function Looks_This_Minute (S : Population_State; P : Integer_32) return Boolean;
   function Spotter_Sees
     (S : Population_State; C : Hood.City.City_State; Spotter, Man : Integer_32) return Boolean;

   procedure Tick_Street
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry);
   --  tickStreetOrders.
   procedure Tick_Combat
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry);
   --  tickCombat then tickOfficeDefence.

   procedure Capture_Exclusions (S : Population_State);
   --  capturePeaceFireExclusions, taken before the orders move.
   procedure Capture_Before (S : Population_State);
   --  sightingCells: where the rival men stood before this minute.
   procedure Tick_Sightings
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry);
   function Armed_Pool_Defenders (S : Population_State; C : Hood.City.City_State; B : Integer_32) return Integer_32;
   --  officeDefence.ts: pool hoods inside the office the gang has guns for.

end Hood.Population.Fights;
