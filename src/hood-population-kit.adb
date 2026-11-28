with Hood.Floats; use Hood.Floats;

package body Hood.Population.Kit is

   procedure Chance_F
     (S : in out Population_State; Main : in out Hood.Random.Mulberry; P : Long_Float; Result : out Boolean) is
   begin
      Hood.Random.Chance_F (Main, P, Result);
      S.Draws_This_Week := S.Draws_This_Week + 1;
   end Chance_F;

   procedure Int
     (S : in out Population_State; Main : in out Hood.Random.Mulberry; Min, Max : Integer_32; Value : out Integer_32) is
   begin
      Hood.Random.Int (Main, Min, Max, Value);
      S.Draws_This_Week := S.Draws_This_Week + 1;
   end Int;

   procedure Range_F
     (S : in out Population_State; Main : in out Hood.Random.Mulberry; Min, Max : Long_Float; Value : out Long_Float) is
   begin
      Hood.Random.Range_F (Main, Min, Max, Value);
      S.Draws_This_Week := S.Draws_This_Week + 1;
   end Range_F;

   procedure Pick
     (S : in out Population_State; Main : in out Hood.Random.Mulberry; Length : Integer_32; Index : out Integer_32) is
   begin
      Hood.Random.Pick_Index (Main, Length, Index);
      S.Draws_This_Week := S.Draws_This_Week + 1;
   end Pick;

   function Clamp5 (Stars : Long_Float) return Long_Float is
     (Long_Float'Max (0.0, Long_Float'Min (5.0, Stars)));

   function Skill_Byte (Stars : Long_Float) return Integer_32 is
     (Round_Int (Clamp5 (Stars) / 5.0 * 63.0));

   function Int_Byte (Stars : Long_Float) return Integer_32 is
     (Round_Int (Clamp5 (Stars) / 5.0 * 255.0));

   function Trunc (V : Long_Float) return Long_Float is
     (if V < 0.0 then -Floor (-V) else Floor (V));

   function Trunc_Int (V : Long_Float) return Integer_32 is
     (if V < 0.0 then -Floor_Int (-V) else Floor_Int (V));

   function Clamp_Byte (V : Integer_32) return Integer_16 is
     (Integer_16 (Integer_32'Max (0, Integer_32'Min (255, V))));

   procedure Set_Hostility (P : in out Person_Rec; G : Gang_Id; V : Integer_32) is
   begin
      P.Hostility (G) := Clamp_Byte (V);
   end Set_Hostility;

   procedure Set_Fear (P : in out Person_Rec; G : Gang_Id; V : Integer_32) is
   begin
      P.Fear (G) := Clamp_Byte (V);
   end Set_Fear;

   procedure Shift_Attitude (P : in out Person_Rec; G : Gang_Id; Hostility, Fear : Integer_32) is
      H0 : constant Integer_32 := Hostility_Of (P, G);
      F0 : constant Integer_32 := Fear_Of (P, G);
   begin
      if Hostility /= 0 then
         Set_Hostility (P, G, H0 + Hostility);
      end if;
      if Fear /= 0 then
         Set_Fear (P, G, F0 + Fear);
      end if;
   end Shift_Attitude;

   procedure Opinion_Shift (P : in out Person_Rec; G : Gang_Id; Delta_V : Long_Float) is
   begin
      P.Opinion (G) := P.Opinion (G) + Delta_V;
      Shift_Attitude (P, G, -Round_Int (Delta_V * 1.28), 0);
   end Opinion_Shift;

   procedure Opinion_Shift_Channels (P : in out Person_Rec; G : Gang_Id; Delta_V : Long_Float; H, F : Integer_32) is
   begin
      P.Opinion (G) := P.Opinion (G) + Delta_V;
      Shift_Attitude (P, G, H, F);
   end Opinion_Shift_Channels;

   procedure Report (S : in out Population_State; G : Gang_Ref; Line : Line_Rec) is
   begin
      if G = 0 or else not S.Gangs (G).Player then
         return;
      end if;
      if S.Message_Count >= Max_Messages then
         for K in 1 .. Max_Messages - 1 loop
            S.Messages (K) := S.Messages (K + 1);
         end loop;
         S.Message_Count := Max_Messages - 1;
      end if;
      S.Message_Count := S.Message_Count + 1;
      S.Messages (Integer (S.Message_Count)) := Line;
      S.Message_Seq := S.Message_Seq + 1;
   end Report;

   procedure Log (S : in out Population_State; Line : Line_Rec) is
   begin
      if S.Log_Count < Max_Log then
         S.Log_Count := S.Log_Count + 1;
         S.Log (Integer (S.Log_Count)) := Line;
      end if;
   end Log;

   procedure Effect
     (S : in out Population_State; Kind : Effect_Kind; From, To : Integer_32; X, Y : Long_Float; A : Integer_32 := 0) is
   begin
      S.Effects (Integer (S.Effect_Seq mod Max_Effects)) :=
        (Kind => Kind, Minute => Abs_Minute (S), From => From, To => To, X => X, Y => Y, A => A);
      S.Effect_Seq := S.Effect_Seq + 1;
   end Effect;

   function Dist (X1, Y1, X2, Y2 : Long_Float) return Long_Float is
      DX : constant Long_Float := X1 - X2;
      DY : constant Long_Float := Y1 - Y2;
   begin
      return Sqrt (DX * DX + DY * DY);
   end Dist;

   function Block_At_Pos (C : Hood.City.City_State; X, Y : Long_Float) return Integer_32 is
      GX : constant Integer_32 := Floor_Int (X / 54.0);
      GY : constant Integer_32 := Floor_Int (Y / 54.0);
   begin
      if GX < 0 or else GY < 0 or else GX >= C.W or else GY >= C.H then
         return No_Id;
      end if;
      return Block_At (C, GX, GY);
   end Block_At_Pos;

   function Living_Role (S : Population_State; Kind : Role) return Integer_32 is
   begin
      for P in Integer_32 range 0 .. S.Count - 1 loop
         if S.People (P).Kind = Kind and then S.People (P).Status /= Dead then
            return P;
         end if;
      end loop;
      return No_Id;
   end Living_Role;

end Hood.Population.Kit;
