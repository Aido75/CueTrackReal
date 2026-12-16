-- CueTrack Dummy Data
USE CueTrack;

START TRANSACTION;

-- 1. Opponent Data
INSERT INTO opponents (name)
VALUES
    ('Dad'),
    ('Andrew'),
    ('Travis'),
    ('Brandon'),
    ('Mason')
ON DUPLICATE KEY UPDATE name = name;

-- Retrieve opponent IDs
SET @dad = (SELECT opponent_id FROM opponents WHERE name = 'Dad');
SET @andrew = (SELECT opponent_id FROM opponents WHERE name = 'Andrew');
SET @travis = (SELECT opponent_id FROM opponents WHERE name = 'Travis');
SET @brandon = (SELECT opponent_id FROM opponents WHERE name = 'Brandon');
SET @mason = (SELECT opponent_id FROM opponents WHERE name = 'Mason');

-- 2. Game Data
INSERT INTO game (
    game_id,
    date,
    opponent_id,
    result,
    venue,
    table_size,
    cue_weight,
    scratches,
    longest_run,
    notes
)
VALUES

-- November Games
(-1, '2026-11-02', @dad, 'Loss',
 'EJ''s Bar', 7.0, 19.0, 4, 2,
 'Scratched twice trying to draw the cue ball back.'),

(-2, '2026-11-04', @andrew, 'Win',
 'Joe''s Surf Shack', 7.0, 19.0, 2, 3,
 'Managed to clear my last three balls after Andrew missed the eight.'),

(-3, '2026-11-06', @travis, 'Loss',
 'Player''s Billiards', 9.0, 20.0, 3, 2,
 'Had trouble adjusting to the longer shots on the nine foot table.'),

(-4, '2026-11-08', @brandon, 'Win',
 'Sticks and Stones', 8.0, 20.0, 2, 4,
 'Made a four ball run early and held onto the lead.'),

(-5, '2026-11-10', @mason, 'Win',
 'EJ''s Bar', 7.0, 19.0, 1, 3,
 'Played a good safety that left Mason without a clear shot.'),

(-6, '2026-11-13', @dad, 'Loss',
 'Player''s Billiards', 9.0, 20.0, 3, 3,
 'Left Dad an easy finish after missing a cut into the corner.'),

(-7, '2026-11-15', @andrew, 'Loss',
 'Joe''s Surf Shack', 7.0, 19.0, 2, 4,
 'Ran four balls but scratched while trying to get position on the eight.'),

(-8, '2026-11-17', @travis, 'Win',
 'Sticks and Stones', 8.0, 20.0, 1, 4,
 'Slowed down my stroke and had much better control of the cue ball.'),

(-9, '2026-11-20', @brandon, 'Win',
 'EJ''s Bar', 7.0, 21.0, 2, 5,
 'The heavier cue felt comfortable during a five ball run.'),

(-10, '2026-11-22', @mason, 'Win',
 'Player''s Billiards', 9.0, 21.0, 1, 4,
 'Made a long straight shot on the eight to finish the game.'),

(-11, '2026-11-25', @dad, 'Loss',
 'EJ''s Bar', 7.0, 21.0, 1, 5,
 'Got down to the eight but left myself a difficult bank shot.'),

(-12, '2026-11-28', @andrew, 'Win',
 'Joe''s Surf Shack', 7.0, 21.0, 0, 5,
 'Kept the cue ball away from the pockets and finished without scratching.'),

-- December Games
(-13, '2026-12-01', @travis, 'Win',
 'Sticks and Stones', 8.0, 21.0, 1, 6,
 'Put together a six ball run after Travis broke up a cluster.'),

(-14, '2026-12-03', @brandon, 'Loss',
 'Player''s Billiards', 9.0, 20.0, 2, 3,
 'Rushed a few shots and gave Brandon ball in hand twice.'),

(-15, '2026-12-05', @mason, 'Win',
 'Joe''s Surf Shack', 7.0, 21.0, 0, 5,
 'Used softer shots to leave better angles for my next ball.'),

(-16, '2026-12-07', @dad, 'Loss',
 'EJ''s Bar', 7.0, 21.0, 1, 6,
 'Ran six balls in a row and Dad still managed to beat me.'),

(-17, '2026-12-09', @andrew, 'Loss',
 'Player''s Billiards', 9.0, 21.0, 1, 4,
 'Missed a thin cut on the eight and Andrew cleared the table.'),

(-18, '2026-12-11', @travis, 'Win',
 'Sticks and Stones', 8.0, 21.0, 0, 6,
 'Broke up a difficult cluster without losing position on my next shot.'),

(-19, '2026-12-13', @brandon, 'Win',
 'EJ''s Bar', 7.0, 21.0, 1, 5,
 'Recovered from an early scratch and made a bank shot to win.'),

(-20, '2026-12-15', @mason, 'Win',
 'Player''s Billiards', 9.0, 21.0, 0, 7,
 'Ran seven balls in one turn with some of my best position play yet.');


-- 3. Practice Session Data
INSERT INTO practice_session (
    practice_id,
    date,
    venue,
    table_size,
    cue_weight,
    duration,
    focus,
    scratches,
    longest_run,
    notes
)
VALUES

-- November Practice Sessions
(-1, '2026-11-03',
 'Player''s Billiards', 9.0, 19.0, 45,
 'Cue Ball Control', 5, 2,
 'Kept putting too much power into my shots and losing control of the cue ball.'),

(-2, '2026-11-07',
 'EJ''s Bar', 7.0, 19.0, 30,
 'Straight Shots', 3, 3,
 'Worked on keeping my stroke straight and following through consistently.'),

(-3, '2026-11-11',
 'Sticks and Stones', 8.0, 20.0, 60,
 'Draw Shots', 4, 3,
 'Started getting decent backspin but still struggled with controlling the distance.'),

(-4, '2026-11-14',
 'Player''s Billiards', 9.0, 20.0, 45,
 'Long Distance Shots', 2, 4,
 'Taking more time to line up my shots helped with accuracy across the table.'),

(-5, '2026-11-18',
 'Joe''s Surf Shack', 7.0, 21.0, 30,
 'Speed Control', 2, 4,
 'Tried a heavier cue and found it easier to control the speed of my shots.'),

(-6, '2026-11-24',
 'Player''s Billiards', 9.0, 21.0, 90,
 'Position Play', 3, 5,
 'Practiced planning two shots ahead instead of focusing entirely on the current ball.'),

-- December Practice Sessions
(-7, '2026-12-02',
 'Sticks and Stones', 8.0, 21.0, 45,
 'Bank Shots', 2, 4,
 'Had more success banking into the corner pockets than the side pockets.'),

(-8, '2026-12-06',
 'EJ''s Bar', 7.0, 21.0, 30,
 'Cut Shots', 1, 5,
 'Practiced thinner cuts and worked on keeping the cue ball away from the pockets.'),

(-9, '2026-12-10',
 'Player''s Billiards', 9.0, 21.0, 75,
 'Pattern Play', 1, 6,
 'Started recognizing better routes through the table and avoiding difficult angles.'),

(-10, '2026-12-14',
 'Sticks and Stones', 8.0, 21.0, 60,
 'Table Clearance', 0, 7,
 'Managed to clear all seven solids in one turn without scratching.');

-- Save changes
COMMIT;

-- 4. Verify Info
SELECT * FROM opponents;
SELECT * FROM game;
SELECT * FROM practice_session;