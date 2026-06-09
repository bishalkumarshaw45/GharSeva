/*
  # Add feedback table for service requests

  1. New Table
    - `feedback`
      - `id` (uuid, primary key)
      - `service_request_id` (uuid, references service_requests)
      - `rating` (integer, 1-5)
      - `comment` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS
    - Add policies for authenticated users
*/

CREATE TABLE IF NOT EXISTS feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_request_id uuid REFERENCES service_requests ON DELETE CASCADE,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view feedback for their requests"
  ON feedback
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM service_requests
      WHERE service_requests.id = feedback.service_request_id
      AND service_requests.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create feedback for their requests"
  ON feedback
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM service_requests
      WHERE service_requests.id = feedback.service_request_id
      AND service_requests.user_id = auth.uid()
    )
  );