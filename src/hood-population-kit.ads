--  Item 7: small helpers shared by the law, the FBI, the fights and the
--  damage (written fresh): the counted draws as rng.ts makes them, the
--  original's skill bytes, attitude writes, messages, the week's log and
--  the page's effects.
with Hood.Random;

package Hood.Population.Kit with Preelaborate is

   Standard_Rules : constant Boolean := True;
   --  rules.ts standardRules: every new game plays the Standard rules
   --  whatever the city's size (citygen.ts:368).

   --  Draws, each counted in Draws_This_Week.
   procedure Chance_F
     (S : in out Population_State; Main : in out Hood.Random.Mulberry; P : Long_Float; Result : out Boolean);
   procedure Int
     (S : in out Population_State; Main : in out Hood.Random.Mulberry; Min, Max : Integer_32; Value : out Integer_32);
   procedure Range_F
     (S : in out Population_State; Main : in out Hood.Random.Mulberry; Min, Max : Long_Float; Value : out Long_Float);
   procedure Pick
     (S : in out Population_State; Main : in out Hood.Random.Mulberry; Length : Integer_32; Index : out Integer_32);
   --  rng.pick: 0 .. Length - 1.

   function Stars (P : Person_Rec; K : Skill) return Long_Float is (Long_Float (P.Skills (K)) / 2.0);
   function Skill_Byte (Stars : Long_Float) return Integer_32;
   --  fireRoll.ts:58: round (clamp (stars, 0, 5) / 5 x 63).
   function Int_Byte (Stars : Long_Float) return Integer_32;
   --  taxes.ts:89 accountantSkillByte: round (clamp (stars, 0, 5) / 5 x 255).
   function Trunc (V : Long_Float) return Long_Float;
   function Trunc_Int (V : Long_Float) return Integer_32;

   function Effective_Hostility (P : Person_Rec; G : Gang_Id) return Integer_32 is
     ((Hostility_Of (P, G) - Fear_Of (P, G) + 256) / 2);
   --  attitudes.ts:87-89.
   procedure Set_Hostility (P : in out Person_Rec; G : Gang_Id; V : Integer_32);
   procedure Set_Fear (P : in out Person_Rec; G : Gang_Id; V : Integer_32);
   --  clampByte (round); attitudes.ts:72-77.
   procedure Shift_Attitude (P : in out Person_Rec; G : Gang_Id; Hostility, Fear : Integer_32);
   --  attitudes.ts:79-84: a zero leaves that channel as it is.
   procedure Opinion_Shift (P : in out Person_Rec; G : Gang_Id; Delta_V : Long_Float);
   --  attitudes.ts:128-133 with no original channel (NO_ORIGINAL_CHANNEL).
   procedure Opinion_Shift_Channels (P : in out Person_Rec; G : Gang_Id; Delta_V : Long_Float; H, F : Integer_32);

   function Abs_Minute (S : Population_State) return Integer_32 is (S.Week * Minutes_Per_Week + S.Minute);
   --  combat.ts:71 absoluteMinute.

   procedure Report (S : in out Population_State; G : Gang_Ref; Line : Line_Rec);
   --  addMessage for the player's gang; the oldest drops when full (events.ts:44).
   procedure Log (S : in out Population_State; Line : Line_Rec);
   --  weekLog.push.
   procedure Effect
     (S : in out Population_State; Kind : Effect_Kind; From, To : Integer_32; X, Y : Long_Float; A : Integer_32 := 0);

   function Dist (X1, Y1, X2, Y2 : Long_Float) return Long_Float;
   function Block_At_Pos (C : Hood.City.City_State; X, Y : Long_Float) return Integer_32;
   --  events.ts blockAtPos: the block (its merged site) at a position, or No_Id.
   function Root_Of (C : Hood.City.City_State; B : Integer_32) return Integer_32 is
     (if C.Blocks (B).Merged_Into /= No_Id then C.Blocks (B).Merged_Into else B);

   function Alive (S : Population_State; P : Integer_32) return Boolean is
     (P in 0 .. S.Count - 1 and then S.People (P).Status /= Dead);
   function On_The_Street (P : Person_Rec) return Boolean is (P.Status in Active | Beaten);

   function Living_Role (S : Population_State; Kind : Role) return Integer_32;
   --  The first living person of a role (the mayor, the chief, the FBI head).

end Hood.Population.Kit;

