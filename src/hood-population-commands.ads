--  The command API of item 5 (1.2.91 api.ts issueOrder, previewOrder,
--  cancelOrder, setPay, sackPerson, promote, demote, moveToTeam,
--  moveToPool), written fresh. Every refusal is a numbered reply whose text
--  the page writes (DESIGN 2.2); the checks run in 1.2.91's order.
with Hood.Population.Orders;

package Hood.Population.Commands with Preelaborate is

   type Reply_Kind is
     (Y_None,
      --  accepted
      Y_Accepted,          --  A lieutenant
      Y_Cancelled,
      Y_Back_On_Street,    --  A person
      Y_Promoted,          --  A person
      Y_Broken_Up,
      Y_Joined,            --  A person, B crew slot
      Y_Already_In,        --  A person, B crew slot
      Y_Bought,            --  A vehicle kind (item 6)
      Y_Weapon_Bought,     --  item 7: A weapon kind
      Y_Street_Given,      --  item 7: A street order kind, B first man, C men, D target or -1
      Y_Job_Queued,        --  item 7: A lawyer job kind
      Y_Done,              --  no text
      --  refused
      Y_No_Crew,
      Y_Lt_Unavailable,
      Y_Positive_Whole,
      Y_Only_People,       --  A lieutenant, B people
      Y_At_Most,           --  A order kind, B people
      Y_Staffing,          --  A line kind, B .. D its numbers
      Y_Valid_Amount,
      Y_Donation_Zero,
      Y_Streets,
      Y_Rate,
      Y_No_Block,
      Y_No_Site,
      Y_Valid_Site,
      Y_Site_Not_Valid,
      Y_Inside_City,
      Y_Nothing_There,
      Y_Cannot_Afford,     --  A cost, B left
      Y_No_Time_Trim,      --  A lieutenant, B total, C kept
      Y_No_Time,           --  A lieutenant
      Y_Too_Many_Orders,   --  proposed: a crew holds 24 orders, the city 512
      Y_No_Order,
      Y_No_Person,
      Y_Choose_Hood,
      Y_Not_In_Pool,
      Y_Max_Lieutenants,   --  A the most (12)
      Y_Could_Not_Promote,
      Y_Choose_Hood_Crew,
      Y_Crew_Full,
      Y_Choose_Crew_Hood,
      Y_Cannot_Afford_It,  --  item 6: a car
      --  item 7
      Y_Choose_Available,  --  street order: one of the men is not his to send
      Y_Choose_Target,     --  street order: no available target
      Y_Only_Go_There,     --  street order: the lawyer only goes where he is sent
      Y_No_Lawyer,
      Y_Not_Eligible,
      Y_Job_Price,
      Y_Job_Full,
      Y_Job_Already,
      Y_Rivals_Only,       --  kidnap: only a rival gang's man
      Y_Buy_Explosives,    --  bomb: none in the office or the crew
      --  v0.8.0
      Y_No_Accountant,     --  "You need an available accountant."
      Y_Audit_Reserved);   --  an audit is already under way this week

   subtype Accepted_Reply is Reply_Kind range Y_Accepted .. Y_Done;

   type Reply is record
      Kind       : Reply_Kind;
      A, B, C, D : Integer_32;
   end record;

   function Ok (R : Reply) return Boolean is (R.Kind in Accepted_Reply);

   procedure Issue
     (S     : in out Population_State;
      C     : Hood.City.City_State;
      G     : Gang_Id;
      Input : Orders.Order_Input;
      R     : out Reply;
      Kept  : out Target_List;
      Kept_Count : out Integer_32;
      Slot  : out Integer_32);
   --  issueOrder. Kept: the sites the lieutenant could manage (Y_No_Time_Trim).
   --  Slot: the new order's slot when accepted.

   procedure Cancel (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id;
                     Order : Integer_32; R : out Reply);
   procedure Set_Pay (S : in out Population_State; G : Gang_Id; Person, Pay : Integer_32; R : out Reply);
   procedure Sack (S : in out Population_State; G : Gang_Id; Person : Integer_32; R : out Reply);
   procedure Promote (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id;
                      Person : Integer_32; R : out Reply);
   procedure Demote (S : in out Population_State; G : Gang_Id; Crew : Integer_32; R : out Reply);
   procedure Move_To_Crew (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id;
                           Person, Crew : Integer_32; R : out Reply);
   procedure Move_To_Pool (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id;
                           Person : Integer_32; R : out Reply);

   procedure Buy_Weapon
     (S : in out Population_State; G : Gang_Id; Kind : Weapon_Kind; Crew : Integer_32; R : out Reply);
   --  Item 7: one weapon for the office (Crew = No_Id) or a crew.
   Max_Street_Men : constant := 10;
   type Street_Men is array (Integer_32 range 1 .. Max_Street_Men) of Integer_32;
   procedure Street_Order
     (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id;
      Men : Street_Men; Count : Integer_32; Kind : Street_Kind; Target : Integer_32;
      X, Y_M : Long_Float; R : out Reply);
   --  Item 7: api.ts issueStreetOrder (goTo, tail, assault, kill).
   procedure Lawyer_Job
     (S : in out Population_State; G : Gang_Id; Kind : Job_Kind; Target : Integer_32; R : out Reply);
   --  Item 7: bribe an official or employ a policeman (the Lawyer panel).
   procedure Toggle_Evade_Tax (S : in out Population_State; G : Gang_Id; R : out Reply);
   --  v0.8.0: api.ts toggleEvadeTax; Y_Done with A 1 (held back) or 0 (paid in full).
   procedure Audit (S : in out Population_State; G : Gang_Id; Target : Integer_32; R : out Reply);
   --  v0.8.0: api.ts orderAudit, the accountant's errand.

   procedure Buy_Vehicle
     (S : in out Population_State; C : Hood.City.City_State; G : Gang_Id;
      Kind : Vehicle_Kind; Crew : Integer_32; R : out Reply);
   --  api.ts buyVehicle: paid from the safe; for the crew (Crew a slot)
   --  or the gang (Crew = No_Id). Its orders are timed again.

end Hood.Population.Commands;
