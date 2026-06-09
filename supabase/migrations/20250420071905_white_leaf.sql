/*
  # Add INSERT policy for profiles table
  
  1. Security Changes
    - Add INSERT policy to allow users to create their own profile
    - Policy ensures users can only insert a profile with their own ID
  
  Note: This is critical for the signup flow to work properly
*/

CREATE POLICY "Users can create own profile"
ON profiles
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = id);