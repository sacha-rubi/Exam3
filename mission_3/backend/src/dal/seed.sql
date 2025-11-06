INSERT IGNORE INTO groups (name) VALUES
 ('React Team'),('Mobile Team'),('UI Team');

INSERT IGNORE INTO rooms (name) VALUES
 ('Large Board Room'),('New York Room'),('Blue Room');

INSERT INTO meetings (group_id, room_id, title, start_at, end_at)
VALUES
  (1, 1, 'Sprint Planning', NOW(), DATE_ADD(NOW(), INTERVAL 2 HOUR)),
  (2, 2, 'Feature Sync', DATE_ADD(NOW(), INTERVAL 3 HOUR), DATE_ADD(NOW(), INTERVAL 5 HOUR)),
  (3, 3, 'Design Review', DATE_ADD(NOW(), INTERVAL -4 HOUR), DATE_ADD(NOW(), INTERVAL -2 HOUR))
ON DUPLICATE KEY UPDATE title=VALUES(title);
