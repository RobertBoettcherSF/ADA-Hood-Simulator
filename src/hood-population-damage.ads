--  Item 7: harm to buildings and the emergencies that follow (1.2.91
--  execution.ts damageBuilding, burnBuilding, destroyBuilding;
--  systems/buildingEmergency.ts, burningEscape.ts), written fresh.
with Hood.City;
with Hood.Random;

package Hood.Population.Damage with Preelaborate is

   procedure Damage_Building
     (S : in out Population_State; C : in out Hood.City.City_State; B : Integer_32; Severity : Long_Float);
   procedure Burn_Building (S : in out Population_State; C : in out Hood.City.City_State; B : Integer_32);
   procedure Destroy_Building (S : in out Population_State; C : in out Hood.City.City_State; B : Integer_32);

   procedure Start_Emergency
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry;
      B : Integer_32; Fire : Boolean; Culprit : Integer_32 := No_Id;
      Delay_S : Long_Float := 0.0);
   --  Delay_S: seconds of the throw before the blaze starts (release plus
   --  flight, presentationEvents.ts:2; buildingEmergency.ts:30).
   --  startBuildingEmergency: up to three inside flee (some die of it),
   --  bystanders recoil, police, firemen and a reporter come.

   procedure Tick
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry);
   --  tickBuildingEmergencies.
   procedure Settle_Escapes
     (S : in out Population_State; C : Hood.City.City_State; Main : in out Hood.Random.Mulberry);
   --  settleBurningEscapes at the week's end; then every incident is cleared.

end Hood.Population.Damage;
