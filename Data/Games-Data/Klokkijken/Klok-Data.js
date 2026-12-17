const heelUurBank = Object.freeze([
  '00:00 = 12 uur', '01:00 = 1 uur', '02:00 = 2 uur', '03:00 = 3 uur', '04:00 = 4 uur', '05:00 = 5 uur',
  '06:00 = 6 uur', '07:00 = 7 uur', '08:00 = 8 uur', '09:00 = 9 uur', '10:00 = 10 uur', '11:00 = 11 uur',
  '12:00 = 12 uur', '13:00 = 1 uur', '14:00 = 2 uur', '15:00 = 3 uur', '16:00 = 4 uur', '17:00 = 5 uur',
  '18:00 = 6 uur', '19:00 = 7 uur', '20:00 = 8 uur', '21:00 = 9 uur', '22:00 = 10 uur', '23:00 = 11 uur'
]);

const halfUurBank = Object.freeze([
  '00:00 = 12 uur', '00:30 = half 1', '01:00 = 1 uur', '01:30 = half 2', '02:00 = 2 uur', '02:30 = half 3',
  '03:00 = 3 uur', '03:30 = half 4', '04:00 = 4 uur', '04:30 = half 5', '05:00 = 5 uur', '05:30 = half 6',
  '06:00 = 6 uur', '06:30 = half 7', '07:00 = 7 uur', '07:30 = half 8', '08:00 = 8 uur', '08:30 = half 9',
  '09:00 = 9 uur', '09:30 = half 10', '10:00 = 10 uur', '10:30 = half 11', '11:00 = 11 uur', '11:30 = half 12',
  '12:00 = 12 uur', '12:30 = half 1', '13:00 = 1 uur', '13:30 = half 2', '14:00 = 2 uur', '14:30 = half 3',
  '15:00 = 3 uur', '15:30 = half 4', '16:00 = 4 uur', '16:30 = half 5', '17:00 = 5 uur', '17:30 = half 6',
  '18:00 = 6 uur', '18:30 = half 7', '19:00 = 7 uur', '19:30 = half 8', '20:00 = 8 uur', '20:30 = half 9',
  '21:00 = 9 uur', '21:30 = half 10', '22:00 = 10 uur', '22:30 = half 11', '23:00 = 11 uur', '23:30 = half 12'
]);

const kwartierBank = Object.freeze([
  // 00:00
  '00:00 = 12 uur', '00:15 = kwart over 12', '00:30 = half 1', '00:45 = kwart voor 1',
  // 01:00
  '01:00 = 1 uur', '01:15 = kwart over 1', '01:30 = half 2', '01:45 = kwart voor 2',
  // 02:00
  '02:00 = 2 uur', '02:15 = kwart over 2', '02:30 = half 3', '02:45 = kwart voor 3',
  // 03:00
  '03:00 = 3 uur', '03:15 = kwart over 3', '03:30 = half 4', '03:45 = kwart voor 4',
  // 04:00
  '04:00 = 4 uur', '04:15 = kwart over 4', '04:30 = half 5', '04:45 = kwart voor 5',
  // 05:00
  '05:00 = 5 uur', '05:15 = kwart over 5', '05:30 = half 6', '05:45 = kwart voor 6',
  // 06:00
  '06:00 = 6 uur', '06:15 = kwart over 6', '06:30 = half 7', '06:45 = kwart voor 7',
  // 07:00
  '07:00 = 7 uur', '07:15 = kwart over 7', '07:30 = half 8', '07:45 = kwart voor 8',
  // 08:00
  '08:00 = 8 uur', '08:15 = kwart over 8', '08:30 = half 9', '08:45 = kwart voor 9',
  // 09:00
  '09:00 = 9 uur', '09:15 = kwart over 9', '09:30 = half 10', '09:45 = kwart voor 10',
  // 10:00
  '10:00 = 10 uur', '10:15 = kwart over 10', '10:30 = half 11', '10:45 = kwart voor 11',
  // 11:00
  '11:00 = 11 uur', '11:15 = kwart over 11', '11:30 = half 12', '11:45 = kwart voor 12',
  // 12:00
  '12:00 = 12 uur', '12:15 = kwart over 12', '12:30 = half 1', '12:45 = kwart voor 1',
  // 13:00
  '13:00 = 1 uur', '13:15 = kwart over 1', '13:30 = half 2', '13:45 = kwart voor 2',
  // 14:00
  '14:00 = 2 uur', '14:15 = kwart over 2', '14:30 = half 3', '14:45 = kwart voor 3',
  // 15:00
  '15:00 = 3 uur', '15:15 = kwart over 3', '15:30 = half 4', '15:45 = kwart voor 4',
  // 16:00
  '16:00 = 4 uur', '16:15 = kwart over 4', '16:30 = half 5', '16:45 = kwart voor 5',
  // 17:00
  '17:00 = 5 uur', '17:15 = kwart over 5', '17:30 = half 6', '17:45 = kwart voor 6',
  // 18:00
  '18:00 = 6 uur', '18:15 = kwart over 6', '18:30 = half 7', '18:45 = kwart voor 7',
  // 19:00
  '19:00 = 7 uur', '19:15 = kwart over 7', '19:30 = half 8', '19:45 = kwart voor 8',
  // 20:00
  '20:00 = 8 uur', '20:15 = kwart over 8', '20:30 = half 9', '20:45 = kwart voor 9',
  // 21:00
  '21:00 = 9 uur', '21:15 = kwart over 9', '21:30 = half 10', '21:45 = kwart voor 10',
  // 22:00
  '22:00 = 10 uur', '22:15 = kwart over 10', '22:30 = half 11', '22:45 = kwart voor 11',
  // 23:00
  '23:00 = 11 uur', '23:15 = kwart over 11', '23:30 = half 12', '23:45 = kwart voor 12'
]);

const vijfMinutenBank = Object.freeze([
  // 00:00
  '00:00 = 12 uur', '00:05 = 5 over 12', '00:10 = 10 over 12', '00:15 = kwart over 12', '00:20 = 10 voor half 1', '00:25 = 5 voor half 1',
  '00:30 = half 1', '00:35 = 5 over half 1', '00:40 = 10 over half 1', '00:45 = kwart voor 1', '00:50 = 10 voor 1', '00:55 = 5 voor 1',
  // 01:00
  '01:00 = 1 uur', '01:05 = 5 over 1', '01:10 = 10 over 1', '01:15 = kwart over 1', '01:20 = 10 voor half 2', '01:25 = 5 voor half 2',
  '01:30 = half 2', '01:35 = 5 over half 2', '01:40 = 10 over half 2', '01:45 = kwart voor 2', '01:50 = 10 voor 2', '01:55 = 5 voor 2',
  // 02:00
  '02:00 = 2 uur', '02:05 = 5 over 2', '02:10 = 10 over 2', '02:15 = kwart over 2', '02:20 = 10 voor half 3', '02:25 = 5 voor half 3',
  '02:30 = half 3', '02:35 = 5 over half 3', '02:40 = 10 over half 3', '02:45 = kwart voor 3', '02:50 = 10 voor 3', '02:55 = 5 voor 3',
  // 03:00
  '03:00 = 3 uur', '03:05 = 5 over 3', '03:10 = 10 over 3', '03:15 = kwart over 3', '03:20 = 10 voor half 4', '03:25 = 5 voor half 4',
  '03:30 = half 4', '03:35 = 5 over half 4', '03:40 = 10 over half 4', '03:45 = kwart voor 4', '03:50 = 10 voor 4', '03:55 = 5 voor 4',
  // 04:00
  '04:00 = 4 uur', '04:05 = 5 over 4', '04:10 = 10 over 4', '04:15 = kwart over 4', '04:20 = 10 voor half 5', '04:25 = 5 voor half 5',
  '04:30 = half 5', '04:35 = 5 over half 5', '04:40 = 10 over half 5', '04:45 = kwart voor 5', '04:50 = 10 voor 5', '04:55 = 5 voor 5',
  // 05:00
  '05:00 = 5 uur', '05:05 = 5 over 5', '05:10 = 10 over 5', '05:15 = kwart over 5', '05:20 = 10 voor half 6', '05:25 = 5 voor half 6',
  '05:30 = half 6', '05:35 = 5 over half 6', '05:40 = 10 over half 6', '05:45 = kwart voor 6', '05:50 = 10 voor 6', '05:55 = 5 voor 6',
  // 06:00
  '06:00 = 6 uur', '06:05 = 5 over 6', '06:10 = 10 over 6', '06:15 = kwart over 6', '06:20 = 10 voor half 7', '06:25 = 5 voor half 7',
  '06:30 = half 7', '06:35 = 5 over half 7', '06:40 = 10 over half 7', '06:45 = kwart voor 7', '06:50 = 10 voor 7', '06:55 = 5 voor 7',
  // 07:00
  '07:00 = 7 uur', '07:05 = 5 over 7', '07:10 = 10 over 7', '07:15 = kwart over 7', '07:20 = 10 voor half 8', '07:25 = 5 voor half 8',
  '07:30 = half 8', '07:35 = 5 over half 8', '07:40 = 10 over half 8', '07:45 = kwart voor 8', '07:50 = 10 voor 8', '07:55 = 5 voor 8',
  // 08:00
  '08:00 = 8 uur', '08:05 = 5 over 8', '08:10 = 10 over 8', '08:15 = kwart over 8', '08:20 = 10 voor half 9', '08:25 = 5 voor half 9',
  '08:30 = half 9', '08:35 = 5 over half 9', '08:40 = 10 over half 9', '08:45 = kwart voor 9', '08:50 = 10 voor 9', '08:55 = 5 voor 9',
  // 09:00
  '09:00 = 9 uur', '09:05 = 5 over 9', '09:10 = 10 over 9', '09:15 = kwart over 9', '09:20 = 10 voor half 10', '09:25 = 5 voor half 10',
  '09:30 = half 10', '09:35 = 5 over half 10', '09:40 = 10 over half 10', '09:45 = kwart voor 10', '09:50 = 10 voor 10', '09:55 = 5 voor 10',
  // 10:00
  '10:00 = 10 uur', '10:05 = 5 over 10', '10:10 = 10 over 10', '10:15 = kwart over 10', '10:20 = 10 voor half 11', '10:25 = 5 voor half 11',
  '10:30 = half 11', '10:35 = 5 over half 11', '10:40 = 10 over half 11', '10:45 = kwart voor 11', '10:50 = 10 voor 11', '10:55 = 5 voor 11',
  // 11:00
  '11:00 = 11 uur', '11:05 = 5 over 11', '11:10 = 10 over 11', '11:15 = kwart over 11', '11:20 = 10 voor half 12', '11:25 = 5 voor half 12',
  '11:30 = half 12', '11:35 = 5 over half 12', '11:40 = 10 over half 12', '11:45 = kwart voor 12', '11:50 = 10 voor 12', '11:55 = 5 voor 12',
  // 12:00
  '12:00 = 12 uur', '12:05 = 5 over 12', '12:10 = 10 over 12', '12:15 = kwart over 12', '12:20 = 10 voor half 1', '12:25 = 5 voor half 1',
  '12:30 = half 1', '12:35 = 5 over half 1', '12:40 = 10 over half 1', '12:45 = kwart voor 1', '12:50 = 10 voor 1', '12:55 = 5 voor 1',
  // 13:00
  '13:00 = 1 uur', '13:05 = 5 over 1', '13:10 = 10 over 1', '13:15 = kwart over 1', '13:20 = 10 voor half 2', '13:25 = 5 voor half 2',
  '13:30 = half 2', '13:35 = 5 over half 2', '13:40 = 10 over half 2', '13:45 = kwart voor 2', '13:50 = 10 voor 2', '13:55 = 5 voor 2',
  // 14:00
  '14:00 = 2 uur', '14:05 = 5 over 2', '14:10 = 10 over 2', '14:15 = kwart over 2', '14:20 = 10 voor half 3', '14:25 = 5 voor half 3',
  '14:30 = half 3', '14:35 = 5 over half 3', '14:40 = 10 over half 3', '14:45 = kwart voor 3', '14:50 = 10 voor 3', '14:55 = 5 voor 3',
  // 15:00
  '15:00 = 3 uur', '15:05 = 5 over 3', '15:10 = 10 over 3', '15:15 = kwart over 3', '15:20 = 10 voor half 4', '15:25 = 5 voor half 4',
  '15:30 = half 4', '15:35 = 5 over half 4', '15:40 = 10 over half 4', '15:45 = kwart voor 4', '15:50 = 10 voor 4', '15:55 = 5 voor 4',
  // 16:00
  '16:00 = 4 uur', '16:05 = 5 over 4', '16:10 = 10 over 4', '16:15 = kwart over 4', '16:20 = 10 voor half 5', '16:25 = 5 voor half 5',
  '16:30 = half 5', '16:35 = 5 over half 5', '16:40 = 10 over half 5', '16:45 = kwart voor 5', '16:50 = 10 voor 5', '16:55 = 5 voor 5',
  // 17:00
  '17:00 = 5 uur', '17:05 = 5 over 5', '17:10 = 10 over 5', '17:15 = kwart over 5', '17:20 = 10 voor half 6', '17:25 = 5 voor half 6',
  '17:30 = half 6', '17:35 = 5 over half 6', '17:40 = 10 over half 6', '17:45 = kwart voor 6', '17:50 = 10 voor 6', '17:55 = 5 voor 6',
  // 18:00
  '18:00 = 6 uur', '18:05 = 5 over 6', '18:10 = 10 over 6', '18:15 = kwart over 6', '18:20 = 10 voor half 7', '18:25 = 5 voor half 7',
  '18:30 = half 7', '18:35 = 5 over half 7', '18:40 = 10 over half 7', '18:45 = kwart voor 7', '18:50 = 10 voor 7', '18:55 = 5 voor 7',
  // 19:00
  '19:00 = 7 uur', '19:05 = 5 over 7', '19:10 = 10 over 7', '19:15 = kwart over 7', '19:20 = 10 voor half 8', '19:25 = 5 voor half 8',
  '19:30 = half 8', '19:35 = 5 over half 8', '19:40 = 10 over half 8', '19:45 = kwart voor 8', '19:50 = 10 voor 8', '19:55 = 5 voor 8',
  // 20:00
  '20:00 = 8 uur', '20:05 = 5 over 8', '20:10 = 10 over 8', '20:15 = kwart over 8', '20:20 = 10 voor half 9', '20:25 = 5 voor half 9',
  '20:30 = half 9', '20:35 = 5 over half 9', '20:40 = 10 over half 9', '20:45 = kwart voor 9', '20:50 = 10 voor 9', '20:55 = 5 voor 9',
  // 21:00
  '21:00 = 9 uur', '21:05 = 5 over 9', '21:10 = 10 over 9', '21:15 = kwart over 9', '21:20 = 10 voor half 10', '21:25 = 5 voor half 10',
  '21:30 = half 10', '21:35 = 5 over half 10', '21:40 = 10 over half 10', '21:45 = kwart voor 10', '21:50 = 10 voor 10', '21:55 = 5 voor 10',
  // 22:00
  '22:00 = 10 uur', '22:05 = 5 over 10', '22:10 = 10 over 10', '22:15 = kwart over 10', '22:20 = 10 voor half 11', '22:25 = 5 voor half 11',
  '22:30 = half 11', '22:35 = 5 over half 11', '22:40 = 10 over half 11', '22:45 = kwart voor 11', '22:50 = 10 voor 11', '22:55 = 5 voor 11',
  // 23:00
  '23:00 = 11 uur', '23:05 = 5 over 11', '23:10 = 10 over 11', '23:15 = kwart over 11', '23:20 = 10 voor half 12', '23:25 = 5 voor half 12',
  '23:30 = half 12', '23:35 = 5 over half 12', '23:40 = 10 over half 12', '23:45 = kwart voor 12', '23:50 = 10 voor 12', '23:55 = 5 voor 12'
]);

const minuutBank = Object.freeze([
  // 00:00
  '00:00 = 12 uur', '00:01 = 1 over 12', '00:02 = 2 over 12', '00:03 = 3 over 12', '00:04 = 4 over 12', '00:05 = 5 over 12',
  '00:06 = 6 over 12', '00:07 = 7 over 12', '00:08 = 8 over 12', '00:09 = 9 over 12', '00:10 = 10 over 12', '00:11 = 11 over 12',
  '00:12 = 12 over 12', '00:13 = 13 over 12', '00:14 = 14 over 12', '00:15 = kwart over 12', '00:16 = 14 voor half 1', '00:17 = 13 voor half 1',
  '00:18 = 12 voor half 1', '00:19 = 11 voor half 1', '00:20 = 10 voor half 1', '00:21 = 9 voor half 1', '00:22 = 8 voor half 1', '00:23 = 7 voor half 1',
  '00:24 = 6 voor half 1', '00:25 = 5 voor half 1', '00:26 = 4 voor half 1', '00:27 = 3 voor half 1', '00:28 = 2 voor half 1', '00:29 = 1 voor half 1',
  '00:30 = half 1', '00:31 = 1 over half 1', '00:32 = 2 over half 1', '00:33 = 3 over half 1', '00:34 = 4 over half 1', '00:35 = 5 over half 1',
  '00:36 = 6 over half 1', '00:37 = 7 over half 1', '00:38 = 8 over half 1', '00:39 = 9 over half 1', '00:40 = 10 over half 1', '00:41 = 11 over half 1',
  '00:42 = 12 over half 1', '00:43 = 13 over half 1', '00:44 = 14 over half 1', '00:45 = kwart voor 1', '00:46 = 14 voor 1', '00:47 = 13 voor 1',
  '00:48 = 12 voor 1', '00:49 = 11 voor 1', '00:50 = 10 voor 1', '00:51 = 9 voor 1', '00:52 = 8 voor 1', '00:53 = 7 voor 1',
  '00:54 = 6 voor 1', '00:55 = 5 voor 1', '00:56 = 4 voor 1', '00:57 = 3 voor 1', '00:58 = 2 voor 1', '00:59 = 1 voor 1',
  // 01:00
  '01:00 = 1 uur', '01:01 = 1 over 1', '01:02 = 2 over 1', '01:03 = 3 over 1', '01:04 = 4 over 1', '01:05 = 5 over 1',
  '01:06 = 6 over 1', '01:07 = 7 over 1', '01:08 = 8 over 1', '01:09 = 9 over 1', '01:10 = 10 over 1', '01:11 = 11 over 1',
  '01:12 = 12 over 1', '01:13 = 13 over 1', '01:14 = 14 over 1', '01:15 = kwart over 1', '01:16 = 14 voor half 2', '01:17 = 13 voor half 2',
  '01:18 = 12 voor half 2', '01:19 = 11 voor half 2', '01:20 = 10 voor half 2', '01:21 = 9 voor half 2', '01:22 = 8 voor half 2', '01:23 = 7 voor half 2',
  '01:24 = 6 voor half 2', '01:25 = 5 voor half 2', '01:26 = 4 voor half 2', '01:27 = 3 voor half 2', '01:28 = 2 voor half 2', '01:29 = 1 voor half 2',
  '01:30 = half 2', '01:31 = 1 over half 2', '01:32 = 2 over half 2', '01:33 = 3 over half 2', '01:34 = 4 over half 2', '01:35 = 5 over half 2',
  '01:36 = 6 over half 2', '01:37 = 7 over half 2', '01:38 = 8 over half 2', '01:39 = 9 over half 2', '01:40 = 10 over half 2', '01:41 = 11 over half 2',
  '01:42 = 12 over half 2', '01:43 = 13 over half 2', '01:44 = 14 over half 2', '01:45 = kwart voor 2', '01:46 = 14 voor 2', '01:47 = 13 voor 2',
  '01:48 = 12 voor 2', '01:49 = 11 voor 2', '01:50 = 10 voor 2', '01:51 = 9 voor 2', '01:52 = 8 voor 2', '01:53 = 7 voor 2',
  '01:54 = 6 voor 2', '01:55 = 5 voor 2', '01:56 = 4 voor 2', '01:57 = 3 voor 2', '01:58 = 2 voor 2', '01:59 = 1 voor 2',
  // 02:00
  '02:00 = 2 uur', '02:01 = 1 over 2', '02:02 = 2 over 2', '02:03 = 3 over 2', '02:04 = 4 over 2', '02:05 = 5 over 2',
  '02:06 = 6 over 2', '02:07 = 7 over 2', '02:08 = 8 over 2', '02:09 = 9 over 2', '02:10 = 10 over 2', '02:11 = 11 over 2',
  '02:12 = 12 over 2', '02:13 = 13 over 2', '02:14 = 14 over 2', '02:15 = kwart over 2', '02:16 = 14 voor half 3', '02:17 = 13 voor half 3',
  '02:18 = 12 voor half 3', '02:19 = 11 voor half 3', '02:20 = 10 voor half 3', '02:21 = 9 voor half 3', '02:22 = 8 voor half 3', '02:23 = 7 voor half 3',
  '02:24 = 6 voor half 3', '02:25 = 5 voor half 3', '02:26 = 4 voor half 3', '02:27 = 3 voor half 3', '02:28 = 2 voor half 3', '02:29 = 1 voor half 3',
  '02:30 = half 3', '02:31 = 1 over half 3', '02:32 = 2 over half 3', '02:33 = 3 over half 3', '02:34 = 4 over half 3', '02:35 = 5 over half 3',
  '02:36 = 6 over half 3', '02:37 = 7 over half 3', '02:38 = 8 over half 3', '02:39 = 9 over half 3', '02:40 = 10 over half 3', '02:41 = 11 over half 3',
  '02:42 = 12 over half 3', '02:43 = 13 over half 3', '02:44 = 14 over half 3', '02:45 = kwart voor 3', '02:46 = 14 voor 3', '02:47 = 13 voor 3',
  '02:48 = 12 voor 3', '02:49 = 11 voor 3', '02:50 = 10 voor 3', '02:51 = 9 voor 3', '02:52 = 8 voor 3', '02:53 = 7 voor 3',
  '02:54 = 6 voor 3', '02:55 = 5 voor 3', '02:56 = 4 voor 3', '02:57 = 3 voor 3', '02:58 = 2 voor 3', '02:59 = 1 voor 3',
  // 03:00
  '03:00 = 3 uur', '03:01 = 1 over 3', '03:02 = 2 over 3', '03:03 = 3 over 3', '03:04 = 4 over 3', '03:05 = 5 over 3',
  '03:06 = 6 over 3', '03:07 = 7 over 3', '03:08 = 8 over 3', '03:09 = 9 over 3', '03:10 = 10 over 3', '03:11 = 11 over 3',
  '03:12 = 12 over 3', '03:13 = 13 over 3', '03:14 = 14 over 3', '03:15 = kwart over 3', '03:16 = 14 voor half 4', '03:17 = 13 voor half 4',
  '03:18 = 12 voor half 4', '03:19 = 11 voor half 4', '03:20 = 10 voor half 4', '03:21 = 9 voor half 4', '03:22 = 8 voor half 4', '03:23 = 7 voor half 4',
  '03:24 = 6 voor half 4', '03:25 = 5 voor half 4', '03:26 = 4 voor half 4', '03:27 = 3 voor half 4', '03:28 = 2 voor half 4', '03:29 = 1 voor half 4',
  '03:30 = half 4', '03:31 = 1 over half 4', '03:32 = 2 over half 4', '03:33 = 3 over half 4', '03:34 = 4 over half 4', '03:35 = 5 over half 4',
  '03:36 = 6 over half 4', '03:37 = 7 over half 4', '03:38 = 8 over half 4', '03:39 = 9 over half 4', '03:40 = 10 over half 4', '03:41 = 11 over half 4',
  '03:42 = 12 over half 4', '03:43 = 13 over half 4', '03:44 = 14 over half 4', '03:45 = kwart voor 4', '03:46 = 14 voor 4', '03:47 = 13 voor 4',
  '03:48 = 12 voor 4', '03:49 = 11 voor 4', '03:50 = 10 voor 4', '03:51 = 9 voor 4', '03:52 = 8 voor 4', '03:53 = 7 voor 4',
  '03:54 = 6 voor 4', '03:55 = 5 voor 4', '03:56 = 4 voor 4', '03:57 = 3 voor 4', '03:58 = 2 voor 4', '03:59 = 1 voor 4',
  // 04:00
  '04:00 = 4 uur', '04:01 = 1 over 4', '04:02 = 2 over 4', '04:03 = 3 over 4', '04:04 = 4 over 4', '04:05 = 5 over 4',
  '04:06 = 6 over 4', '04:07 = 7 over 4', '04:08 = 8 over 4', '04:09 = 9 over 4', '04:10 = 10 over 4', '04:11 = 11 over 4',
  '04:12 = 12 over 4', '04:13 = 13 over 4', '04:14 = 14 over 4', '04:15 = kwart over 4', '04:16 = 14 voor half 5', '04:17 = 13 voor half 5',
  '04:18 = 12 voor half 5', '04:19 = 11 voor half 5', '04:20 = 10 voor half 5', '04:21 = 9 voor half 5', '04:22 = 8 voor half 5', '04:23 = 7 voor half 5',
  '04:24 = 6 voor half 5', '04:25 = 5 voor half 5', '04:26 = 4 voor half 5', '04:27 = 3 voor half 5', '04:28 = 2 voor half 5', '04:29 = 1 voor half 5',
  '04:30 = half 5', '04:31 = 1 over half 5', '04:32 = 2 over half 5', '04:33 = 3 over half 5', '04:34 = 4 over half 5', '04:35 = 5 over half 5',
  '04:36 = 6 over half 5', '04:37 = 7 over half 5', '04:38 = 8 over half 5', '04:39 = 9 over half 5', '04:40 = 10 over half 5', '04:41 = 11 over half 5',
  '04:42 = 12 over half 5', '04:43 = 13 over half 5', '04:44 = 14 over half 5', '04:45 = kwart voor 5', '04:46 = 14 voor 5', '04:47 = 13 voor 5',
  '04:48 = 12 voor 5', '04:49 = 11 voor 5', '04:50 = 10 voor 5', '04:51 = 9 voor 5', '04:52 = 8 voor 5', '04:53 = 7 voor 5',
  '04:54 = 6 voor 5', '04:55 = 5 voor 5', '04:56 = 4 voor 5', '04:57 = 3 voor 5', '04:58 = 2 voor 5', '04:59 = 1 voor 5',
  // 05:00
  '05:00 = 5 uur', '05:01 = 1 over 5', '05:02 = 2 over 5', '05:03 = 3 over 5', '05:04 = 4 over 5', '05:05 = 5 over 5',
  '05:06 = 6 over 5', '05:07 = 7 over 5', '05:08 = 8 over 5', '05:09 = 9 over 5', '05:10 = 10 over 5', '05:11 = 11 over 5',
  '05:12 = 12 over 5', '05:13 = 13 over 5', '05:14 = 14 over 5', '05:15 = kwart over 5', '05:16 = 14 voor half 6', '05:17 = 13 voor half 6',
  '05:18 = 12 voor half 6', '05:19 = 11 voor half 6', '05:20 = 10 voor half 6', '05:21 = 9 voor half 6', '05:22 = 8 voor half 6', '05:23 = 7 voor half 6',
  '05:24 = 6 voor half 6', '05:25 = 5 voor half 6', '05:26 = 4 voor half 6', '05:27 = 3 voor half 6', '05:28 = 2 voor half 6', '05:29 = 1 voor half 6',
  '05:30 = half 6', '05:31 = 1 over half 6', '05:32 = 2 over half 6', '05:33 = 3 over half 6', '05:34 = 4 over half 6', '05:35 = 5 over half 6',
  '05:36 = 6 over half 6', '05:37 = 7 over half 6', '05:38 = 8 over half 6', '05:39 = 9 over half 6', '05:40 = 10 over half 6', '05:41 = 11 over half 6',
  '05:42 = 12 over half 6', '05:43 = 13 over half 6', '05:44 = 14 over half 6', '05:45 = kwart voor 6', '05:46 = 14 voor 6', '05:47 = 13 voor 6',
  '05:48 = 12 voor 6', '05:49 = 11 voor 6', '05:50 = 10 voor 6', '05:51 = 9 voor 6', '05:52 = 8 voor 6', '05:53 = 7 voor 6',
  '05:54 = 6 voor 6', '05:55 = 5 voor 6', '05:56 = 4 voor 6', '05:57 = 3 voor 6', '05:58 = 2 voor 6', '05:59 = 1 voor 6',
  // 06:00
  '06:00 = 6 uur', '06:01 = 1 over 6', '06:02 = 2 over 6', '06:03 = 3 over 6', '06:04 = 4 over 6', '06:05 = 5 over 6',
  '06:06 = 6 over 6', '06:07 = 7 over 6', '06:08 = 8 over 6', '06:09 = 9 over 6', '06:10 = 10 over 6', '06:11 = 11 over 6',
  '06:12 = 12 over 6', '06:13 = 13 over 6', '06:14 = 14 over 6', '06:15 = kwart over 6', '06:16 = 14 voor half 7', '06:17 = 13 voor half 7',
  '06:18 = 12 voor half 7', '06:19 = 11 voor half 7', '06:20 = 10 voor half 7', '06:21 = 9 voor half 7', '06:22 = 8 voor half 7', '06:23 = 7 voor half 7',
  '06:24 = 6 voor half 7', '06:25 = 5 voor half 7', '06:26 = 4 voor half 7', '06:27 = 3 voor half 7', '06:28 = 2 voor half 7', '06:29 = 1 voor half 7',
  '06:30 = half 7', '06:31 = 1 over half 7', '06:32 = 2 over half 7', '06:33 = 3 over half 7', '06:34 = 4 over half 7', '06:35 = 5 over half 7',
  '06:36 = 6 over half 7', '06:37 = 7 over half 7', '06:38 = 8 over half 7', '06:39 = 9 over half 7', '06:40 = 10 over half 7', '06:41 = 11 over half 7',
  '06:42 = 12 over half 7', '06:43 = 13 over half 7', '06:44 = 14 over half 7', '06:45 = kwart voor 7', '06:46 = 14 voor 7', '06:47 = 13 voor 7',
  '06:48 = 12 voor 7', '06:49 = 11 voor 7', '06:50 = 10 voor 7', '06:51 = 9 voor 7', '06:52 = 8 voor 7', '06:53 = 7 voor 7',
  '06:54 = 6 voor 7', '06:55 = 5 voor 7', '06:56 = 4 voor 7', '06:57 = 3 voor 7', '06:58 = 2 voor 7', '06:59 = 1 voor 7',
  // 07:00
  '07:00 = 7 uur', '07:01 = 1 over 7', '07:02 = 2 over 7', '07:03 = 3 over 7', '07:04 = 4 over 7', '07:05 = 5 over 7',
  '07:06 = 6 over 7', '07:07 = 7 over 7', '07:08 = 8 over 7', '07:09 = 9 over 7', '07:10 = 10 over 7', '07:11 = 11 over 7',
  '07:12 = 12 over 7', '07:13 = 13 over 7', '07:14 = 14 over 7', '07:15 = kwart over 7', '07:16 = 14 voor half 8', '07:17 = 13 voor half 8',
  '07:18 = 12 voor half 8', '07:19 = 11 voor half 8', '07:20 = 10 voor half 8', '07:21 = 9 voor half 8', '07:22 = 8 voor half 8', '07:23 = 7 voor half 8',
  '07:24 = 6 voor half 8', '07:25 = 5 voor half 8', '07:26 = 4 voor half 8', '07:27 = 3 voor half 8', '07:28 = 2 voor half 8', '07:29 = 1 voor half 8',
  '07:30 = half 8', '07:31 = 1 over half 8', '07:32 = 2 over half 8', '07:33 = 3 over half 8', '07:34 = 4 over half 8', '07:35 = 5 over half 8',
  '07:36 = 6 over half 8', '07:37 = 7 over half 8', '07:38 = 8 over half 8', '07:39 = 9 over half 8', '07:40 = 10 over half 8', '07:41 = 11 over half 8',
  '07:42 = 12 over half 8', '07:43 = 13 over half 8', '07:44 = 14 over half 8', '07:45 = kwart voor 8', '07:46 = 14 voor 8', '07:47 = 13 voor 8',
  '07:48 = 12 voor 8', '07:49 = 11 voor 8', '07:50 = 10 voor 8', '07:51 = 9 voor 8', '07:52 = 8 voor 8', '07:53 = 7 voor 8',
  '07:54 = 6 voor 8', '07:55 = 5 voor 8', '07:56 = 4 voor 8', '07:57 = 3 voor 8', '07:58 = 2 voor 8', '07:59 = 1 voor 8',
  // 08:00
  '08:00 = 8 uur', '08:01 = 1 over 8', '08:02 = 2 over 8', '08:03 = 3 over 8', '08:04 = 4 over 8', '08:05 = 5 over 8',
  '08:06 = 6 over 8', '08:07 = 7 over 8', '08:08 = 8 over 8', '08:09 = 9 over 8', '08:10 = 10 over 8', '08:11 = 11 over 8',
  '08:12 = 12 over 8', '08:13 = 13 over 8', '08:14 = 14 over 8', '08:15 = kwart over 8', '08:16 = 14 voor half 9', '08:17 = 13 voor half 9',
  '08:18 = 12 voor half 9', '08:19 = 11 voor half 9', '08:20 = 10 voor half 9', '08:21 = 9 voor half 9', '08:22 = 8 voor half 9', '08:23 = 7 voor half 9',
  '08:24 = 6 voor half 9', '08:25 = 5 voor half 9', '08:26 = 4 voor half 9', '08:27 = 3 voor half 9', '08:28 = 2 voor half 9', '08:29 = 1 voor half 9',
  '08:30 = half 9', '08:31 = 1 over half 9', '08:32 = 2 over half 9', '08:33 = 3 over half 9', '08:34 = 4 over half 9', '08:35 = 5 over half 9',
  '08:36 = 6 over half 9', '08:37 = 7 over half 9', '08:38 = 8 over half 9', '08:39 = 9 over half 9', '08:40 = 10 over half 9', '08:41 = 11 over half 9',
  '08:42 = 12 over half 9', '08:43 = 13 over half 9', '08:44 = 14 over half 9', '08:45 = kwart voor 9', '08:46 = 14 voor 9', '08:47 = 13 voor 9',
  '08:48 = 12 voor 9', '08:49 = 11 voor 9', '08:50 = 10 voor 9', '08:51 = 9 voor 9', '08:52 = 8 voor 9', '08:53 = 7 voor 9',
  '08:54 = 6 voor 9', '08:55 = 5 voor 9', '08:56 = 4 voor 9', '08:57 = 3 voor 9', '08:58 = 2 voor 9', '08:59 = 1 voor 9',
  // 09:00
  '09:00 = 9 uur', '09:01 = 1 over 9', '09:02 = 2 over 9', '09:03 = 3 over 9', '09:04 = 4 over 9', '09:05 = 5 over 9',
  '09:06 = 6 over 9', '09:07 = 7 over 9', '09:08 = 8 over 9', '09:09 = 9 over 9', '09:10 = 10 over 9', '09:11 = 11 over 9',
  '09:12 = 12 over 9', '09:13 = 13 over 9', '09:14 = 14 over 9', '09:15 = kwart over 9', '09:16 = 14 voor half 10', '09:17 = 13 voor half 10',
  '09:18 = 12 voor half 10', '09:19 = 11 voor half 10', '09:20 = 10 voor half 10', '09:21 = 9 voor half 10', '09:22 = 8 voor half 10', '09:23 = 7 voor half 10',
  '09:24 = 6 voor half 10', '09:25 = 5 voor half 10', '09:26 = 4 voor half 10', '09:27 = 3 voor half 10', '09:28 = 2 voor half 10', '09:29 = 1 voor half 10',
  '09:30 = half 10', '09:31 = 1 over half 10', '09:32 = 2 over half 10', '09:33 = 3 over half 10', '09:34 = 4 over half 10', '09:35 = 5 over half 10',
  '09:36 = 6 over half 10', '09:37 = 7 over half 10', '09:38 = 8 over half 10', '09:39 = 9 over half 10', '09:40 = 10 over half 10', '09:41 = 11 over half 10',
  '09:42 = 12 over half 10', '09:43 = 13 over half 10', '09:44 = 14 over half 10', '09:45 = kwart voor 10', '09:46 = 14 voor 10', '09:47 = 13 voor 10',
  '09:48 = 12 voor 10', '09:49 = 11 voor 10', '09:50 = 10 voor 10', '09:51 = 9 voor 10', '09:52 = 8 voor 10', '09:53 = 7 voor 10',
  '09:54 = 6 voor 10', '09:55 = 5 voor 10', '09:56 = 4 voor 10', '09:57 = 3 voor 10', '09:58 = 2 voor 10', '09:59 = 1 voor 10',
  // 10:00
  '10:00 = 10 uur', '10:01 = 1 over 10', '10:02 = 2 over 10', '10:03 = 3 over 10', '10:04 = 4 over 10', '10:05 = 5 over 10',
  '10:06 = 6 over 10', '10:07 = 7 over 10', '10:08 = 8 over 10', '10:09 = 9 over 10', '10:10 = 10 over 10', '10:11 = 11 over 10',
  '10:12 = 12 over 10', '10:13 = 13 over 10', '10:14 = 14 over 10', '10:15 = kwart over 10', '10:16 = 14 voor half 11', '10:17 = 13 voor half 11',
  '10:18 = 12 voor half 11', '10:19 = 11 voor half 11', '10:20 = 10 voor half 11', '10:21 = 9 voor half 11', '10:22 = 8 voor half 11', '10:23 = 7 voor half 11',
  '10:24 = 6 voor half 11', '10:25 = 5 voor half 11', '10:26 = 4 voor half 11', '10:27 = 3 voor half 11', '10:28 = 2 voor half 11', '10:29 = 1 voor half 11',
  '10:30 = half 11', '10:31 = 1 over half 11', '10:32 = 2 over half 11', '10:33 = 3 over half 11', '10:34 = 4 over half 11', '10:35 = 5 over half 11',
  '10:36 = 6 over half 11', '10:37 = 7 over half 11', '10:38 = 8 over half 11', '10:39 = 9 over half 11', '10:40 = 10 over half 11', '10:41 = 11 over half 11',
  '10:42 = 12 over half 11', '10:43 = 13 over half 11', '10:44 = 14 over half 11', '10:45 = kwart voor 11', '10:46 = 14 voor 11', '10:47 = 13 voor 11',
  '10:48 = 12 voor 11', '10:49 = 11 voor 11', '10:50 = 10 voor 11', '10:51 = 9 voor 11', '10:52 = 8 voor 11', '10:53 = 7 voor 11',
  '10:54 = 6 voor 11', '10:55 = 5 voor 11', '10:56 = 4 voor 11', '10:57 = 3 voor 11', '10:58 = 2 voor 11', '10:59 = 1 voor 11',
  // 11:00
  '11:00 = 11 uur', '11:01 = 1 over 11', '11:02 = 2 over 11', '11:03 = 3 over 11', '11:04 = 4 over 11', '11:05 = 5 over 11',
  '11:06 = 6 over 11', '11:07 = 7 over 11', '11:08 = 8 over 11', '11:09 = 9 over 11', '11:10 = 10 over 11', '11:11 = 11 over 11',
  '11:12 = 12 over 11', '11:13 = 13 over 11', '11:14 = 14 over 11', '11:15 = kwart over 11', '11:16 = 14 voor half 12', '11:17 = 13 voor half 12',
  '11:18 = 12 voor half 12', '11:19 = 11 voor half 12', '11:20 = 10 voor half 12', '11:21 = 9 voor half 12', '11:22 = 8 voor half 12', '11:23 = 7 voor half 12',
  '11:24 = 6 voor half 12', '11:25 = 5 voor half 12', '11:26 = 4 voor half 12', '11:27 = 3 voor half 12', '11:28 = 2 voor half 12', '11:29 = 1 voor half 12',
  '11:30 = half 12', '11:31 = 1 over half 12', '11:32 = 2 over half 12', '11:33 = 3 over half 12', '11:34 = 4 over half 12', '11:35 = 5 over half 12',
  '11:36 = 6 over half 12', '11:37 = 7 over half 12', '11:38 = 8 over half 12', '11:39 = 9 over half 12', '11:40 = 10 over half 12', '11:41 = 11 over half 12',
  '11:42 = 12 over half 12', '11:43 = 13 over half 12', '11:44 = 14 over half 12', '11:45 = kwart voor 12', '11:46 = 14 voor 12', '11:47 = 13 voor 12',
  '11:48 = 12 voor 12', '11:49 = 11 voor 12', '11:50 = 10 voor 12', '11:51 = 9 voor 12', '11:52 = 8 voor 12', '11:53 = 7 voor 12',
  '11:54 = 6 voor 12', '11:55 = 5 voor 12', '11:56 = 4 voor 12', '11:57 = 3 voor 12', '11:58 = 2 voor 12', '11:59 = 1 voor 12',
  // 12:00
  '12:00 = 12 uur', '12:01 = 1 over 12', '12:02 = 2 over 12', '12:03 = 3 over 12', '12:04 = 4 over 12', '12:05 = 5 over 12',
  '12:06 = 6 over 12', '12:07 = 7 over 12', '12:08 = 8 over 12', '12:09 = 9 over 12', '12:10 = 10 over 12', '12:11 = 11 over 12',
  '12:12 = 12 over 12', '12:13 = 13 over 12', '12:14 = 14 over 12', '12:15 = kwart over 12', '12:16 = 14 voor half 1', '12:17 = 13 voor half 1',
  '12:18 = 12 voor half 1', '12:19 = 11 voor half 1', '12:20 = 10 voor half 1', '12:21 = 9 voor half 1', '12:22 = 8 voor half 1', '12:23 = 7 voor half 1',
  '12:24 = 6 voor half 1', '12:25 = 5 voor half 1', '12:26 = 4 voor half 1', '12:27 = 3 voor half 1', '12:28 = 2 voor half 1', '12:29 = 1 voor half 1',
  '12:30 = half 1', '12:31 = 1 over half 1', '12:32 = 2 over half 1', '12:33 = 3 over half 1', '12:34 = 4 over half 1', '12:35 = 5 over half 1',
  '12:36 = 6 over half 1', '12:37 = 7 over half 1', '12:38 = 8 over half 1', '12:39 = 9 over half 1', '12:40 = 10 over half 1', '12:41 = 11 over half 1',
  '12:42 = 12 over half 1', '12:43 = 13 over half 1', '12:44 = 14 over half 1', '12:45 = kwart voor 1', '12:46 = 14 voor 1', '12:47 = 13 voor 1',
  '12:48 = 12 voor 1', '12:49 = 11 voor 1', '12:50 = 10 voor 1', '12:51 = 9 voor 1', '12:52 = 8 voor 1', '12:53 = 7 voor 1',
  '12:54 = 6 voor 1', '12:55 = 5 voor 1', '12:56 = 4 voor 1', '12:57 = 3 voor 1', '12:58 = 2 voor 1', '12:59 = 1 voor 1',
  // 13:00
  '13:00 = 1 uur', '13:01 = 1 over 1', '13:02 = 2 over 1', '13:03 = 3 over 1', '13:04 = 4 over 1', '13:05 = 5 over 1',
  '13:06 = 6 over 1', '13:07 = 7 over 1', '13:08 = 8 over 1', '13:09 = 9 over 1', '13:10 = 10 over 1', '13:11 = 11 over 1',
  '13:12 = 12 over 1', '13:13 = 13 over 1', '13:14 = 14 over 1', '13:15 = kwart over 1', '13:16 = 14 voor half 2', '13:17 = 13 voor half 2',
  '13:18 = 12 voor half 2', '13:19 = 11 voor half 2', '13:20 = 10 voor half 2', '13:21 = 9 voor half 2', '13:22 = 8 voor half 2', '13:23 = 7 voor half 2',
  '13:24 = 6 voor half 2', '13:25 = 5 voor half 2', '13:26 = 4 voor half 2', '13:27 = 3 voor half 2', '13:28 = 2 voor half 2', '13:29 = 1 voor half 2',
  '13:30 = half 2', '13:31 = 1 over half 2', '13:32 = 2 over half 2', '13:33 = 3 over half 2', '13:34 = 4 over half 2', '13:35 = 5 over half 2',
  '13:36 = 6 over half 2', '13:37 = 7 over half 2', '13:38 = 8 over half 2', '13:39 = 9 over half 2', '13:40 = 10 over half 2', '13:41 = 11 over half 2',
  '13:42 = 12 over half 2', '13:43 = 13 over half 2', '13:44 = 14 over half 2', '13:45 = kwart voor 2', '13:46 = 14 voor 2', '13:47 = 13 voor 2',
  '13:48 = 12 voor 2', '13:49 = 11 voor 2', '13:50 = 10 voor 2', '13:51 = 9 voor 2', '13:52 = 8 voor 2', '13:53 = 7 voor 2',
  '13:54 = 6 voor 2', '13:55 = 5 voor 2', '13:56 = 4 voor 2', '13:57 = 3 voor 2', '13:58 = 2 voor 2', '13:59 = 1 voor 2',
  // 14:00
  '14:00 = 2 uur', '14:01 = 1 over 2', '14:02 = 2 over 2', '14:03 = 3 over 2', '14:04 = 4 over 2', '14:05 = 5 over 2',
  '14:06 = 6 over 2', '14:07 = 7 over 2', '14:08 = 8 over 2', '14:09 = 9 over 2', '14:10 = 10 over 2', '14:11 = 11 over 2',
  '14:12 = 12 over 2', '14:13 = 13 over 2', '14:14 = 14 over 2', '14:15 = kwart over 2', '14:16 = 14 voor half 3', '14:17 = 13 voor half 3',
  '14:18 = 12 voor half 3', '14:19 = 11 voor half 3', '14:20 = 10 voor half 3', '14:21 = 9 voor half 3', '14:22 = 8 voor half 3', '14:23 = 7 voor half 3',
  '14:24 = 6 voor half 3', '14:25 = 5 voor half 3', '14:26 = 4 voor half 3', '14:27 = 3 voor half 3', '14:28 = 2 voor half 3', '14:29 = 1 voor half 3',
  '14:30 = half 3', '14:31 = 1 over half 3', '14:32 = 2 over half 3', '14:33 = 3 over half 3', '14:34 = 4 over half 3', '14:35 = 5 over half 3',
  '14:36 = 6 over half 3', '14:37 = 7 over half 3', '14:38 = 8 over half 3', '14:39 = 9 over half 3', '14:40 = 10 over half 3', '14:41 = 11 over half 3',
  '14:42 = 12 over half 3', '14:43 = 13 over half 3', '14:44 = 14 over half 3', '14:45 = kwart voor 3', '14:46 = 14 voor 3', '14:47 = 13 voor 3',
  '14:48 = 12 voor 3', '14:49 = 11 voor 3', '14:50 = 10 voor 3', '14:51 = 9 voor 3', '14:52 = 8 voor 3', '14:53 = 7 voor 3',
  '14:54 = 6 voor 3', '14:55 = 5 voor 3', '14:56 = 4 voor 3', '14:57 = 3 voor 3', '14:58 = 2 voor 3', '14:59 = 1 voor 3',
  // 15:00
  '15:00 = 3 uur', '15:01 = 1 over 3', '15:02 = 2 over 3', '15:03 = 3 over 3', '15:04 = 4 over 3', '15:05 = 5 over 3',
  '15:06 = 6 over 3', '15:07 = 7 over 3', '15:08 = 8 over 3', '15:09 = 9 over 3', '15:10 = 10 over 3', '15:11 = 11 over 3',
  '15:12 = 12 over 3', '15:13 = 13 over 3', '15:14 = 14 over 3', '15:15 = kwart over 3', '15:16 = 14 voor half 4', '15:17 = 13 voor half 4',
  '15:18 = 12 voor half 4', '15:19 = 11 voor half 4', '15:20 = 10 voor half 4', '15:21 = 9 voor half 4', '15:22 = 8 voor half 4', '15:23 = 7 voor half 4',
  '15:24 = 6 voor half 4', '15:25 = 5 voor half 4', '15:26 = 4 voor half 4', '15:27 = 3 voor half 4', '15:28 = 2 voor half 4', '15:29 = 1 voor half 4',
  '15:30 = half 4', '15:31 = 1 over half 4', '15:32 = 2 over half 4', '15:33 = 3 over half 4', '15:34 = 4 over half 4', '15:35 = 5 over half 4',
  '15:36 = 6 over half 4', '15:37 = 7 over half 4', '15:38 = 8 over half 4', '15:39 = 9 over half 4', '15:40 = 10 over half 4', '15:41 = 11 over half 4',
  '15:42 = 12 over half 4', '15:43 = 13 over half 4', '15:44 = 14 over half 4', '15:45 = kwart voor 4', '15:46 = 14 voor 4', '15:47 = 13 voor 4',
  '15:48 = 12 voor 4', '15:49 = 11 voor 4', '15:50 = 10 voor 4', '15:51 = 9 voor 4', '15:52 = 8 voor 4', '15:53 = 7 voor 4',
  '15:54 = 6 voor 4', '15:55 = 5 voor 4', '15:56 = 4 voor 4', '15:57 = 3 voor 4', '15:58 = 2 voor 4', '15:59 = 1 voor 4',
  // 16:00
  '16:00 = 4 uur', '16:01 = 1 over 4', '16:02 = 2 over 4', '16:03 = 3 over 4', '16:04 = 4 over 4', '16:05 = 5 over 4',
  '16:06 = 6 over 4', '16:07 = 7 over 4', '16:08 = 8 over 4', '16:09 = 9 over 4', '16:10 = 10 over 4', '16:11 = 11 over 4',
  '16:12 = 12 over 4', '16:13 = 13 over 4', '16:14 = 14 over 4', '16:15 = kwart over 4', '16:16 = 14 voor half 5', '16:17 = 13 voor half 5',
  '16:18 = 12 voor half 5', '16:19 = 11 voor half 5', '16:20 = 10 voor half 5', '16:21 = 9 voor half 5', '16:22 = 8 voor half 5', '16:23 = 7 voor half 5',
  '16:24 = 6 voor half 5', '16:25 = 5 voor half 5', '16:26 = 4 voor half 5', '16:27 = 3 voor half 5', '16:28 = 2 voor half 5', '16:29 = 1 voor half 5',
  '16:30 = half 5', '16:31 = 1 over half 5', '16:32 = 2 over half 5', '16:33 = 3 over half 5', '16:34 = 4 over half 5', '16:35 = 5 over half 5',
  '16:36 = 6 over half 5', '16:37 = 7 over half 5', '16:38 = 8 over half 5', '16:39 = 9 over half 5', '16:40 = 10 over half 5', '16:41 = 11 over half 5',
  '16:42 = 12 over half 5', '16:43 = 13 over half 5', '16:44 = 14 over half 5', '16:45 = kwart voor 5', '16:46 = 14 voor 5', '16:47 = 13 voor 5',
  '16:48 = 12 voor 5', '16:49 = 11 voor 5', '16:50 = 10 voor 5', '16:51 = 9 voor 5', '16:52 = 8 voor 5', '16:53 = 7 voor 5',
  '16:54 = 6 voor 5', '16:55 = 5 voor 5', '16:56 = 4 voor 5', '16:57 = 3 voor 5', '16:58 = 2 voor 5', '16:59 = 1 voor 5',
  // 17:00
  '17:00 = 5 uur', '17:01 = 1 over 5', '17:02 = 2 over 5', '17:03 = 3 over 5', '17:04 = 4 over 5', '17:05 = 5 over 5',
  '17:06 = 6 over 5', '17:07 = 7 over 5', '17:08 = 8 over 5', '17:09 = 9 over 5', '17:10 = 10 over 5', '17:11 = 11 over 5',
  '17:12 = 12 over 5', '17:13 = 13 over 5', '17:14 = 14 over 5', '17:15 = kwart over 5', '17:16 = 14 voor half 6', '17:17 = 13 voor half 6',
  '17:18 = 12 voor half 6', '17:19 = 11 voor half 6', '17:20 = 10 voor half 6', '17:21 = 9 voor half 6', '17:22 = 8 voor half 6', '17:23 = 7 voor half 6',
  '17:24 = 6 voor half 6', '17:25 = 5 voor half 6', '17:26 = 4 voor half 6', '17:27 = 3 voor half 6', '17:28 = 2 voor half 6', '17:29 = 1 voor half 6',
  '17:30 = half 6', '17:31 = 1 over half 6', '17:32 = 2 over half 6', '17:33 = 3 over half 6', '17:34 = 4 over half 6', '17:35 = 5 over half 6',
  '17:36 = 6 over half 6', '17:37 = 7 over half 6', '17:38 = 8 over half 6', '17:39 = 9 over half 6', '17:40 = 10 over half 6', '17:41 = 11 over half 6',
  '17:42 = 12 over half 6', '17:43 = 13 over half 6', '17:44 = 14 over half 6', '17:45 = kwart voor 6', '17:46 = 14 voor 6', '17:47 = 13 voor 6',
  '17:48 = 12 voor 6', '17:49 = 11 voor 6', '17:50 = 10 voor 6', '17:51 = 9 voor 6', '17:52 = 8 voor 6', '17:53 = 7 voor 6',
  '17:54 = 6 voor 6', '17:55 = 5 voor 6', '17:56 = 4 voor 6', '17:57 = 3 voor 6', '17:58 = 2 voor 6', '17:59 = 1 voor 6',
  // 18:00
  '18:00 = 6 uur', '18:01 = 1 over 6', '18:02 = 2 over 6', '18:03 = 3 over 6', '18:04 = 4 over 6', '18:05 = 5 over 6',
  '18:06 = 6 over 6', '18:07 = 7 over 6', '18:08 = 8 over 6', '18:09 = 9 over 6', '18:10 = 10 over 6', '18:11 = 11 over 6',
  '18:12 = 12 over 6', '18:13 = 13 over 6', '18:14 = 14 over 6', '18:15 = kwart over 6', '18:16 = 14 voor half 7', '18:17 = 13 voor half 7',
  '18:18 = 12 voor half 7', '18:19 = 11 voor half 7', '18:20 = 10 voor half 7', '18:21 = 9 voor half 7', '18:22 = 8 voor half 7', '18:23 = 7 voor half 7',
  '18:24 = 6 voor half 7', '18:25 = 5 voor half 7', '18:26 = 4 voor half 7', '18:27 = 3 voor half 7', '18:28 = 2 voor half 7', '18:29 = 1 voor half 7',
  '18:30 = half 7', '18:31 = 1 over half 7', '18:32 = 2 over half 7', '18:33 = 3 over half 7', '18:34 = 4 over half 7', '18:35 = 5 over half 7',
  '18:36 = 6 over half 7', '18:37 = 7 over half 7', '18:38 = 8 over half 7', '18:39 = 9 over half 7', '18:40 = 10 over half 7', '18:41 = 11 over half 7',
  '18:42 = 12 over half 7', '18:43 = 13 over half 7', '18:44 = 14 over half 7', '18:45 = kwart voor 7', '18:46 = 14 voor 7', '18:47 = 13 voor 7',
  '18:48 = 12 voor 7', '18:49 = 11 voor 7', '18:50 = 10 voor 7', '18:51 = 9 voor 7', '18:52 = 8 voor 7', '18:53 = 7 voor 7',
  '18:54 = 6 voor 7', '18:55 = 5 voor 7', '18:56 = 4 voor 7', '18:57 = 3 voor 7', '18:58 = 2 voor 7', '18:59 = 1 voor 7',
  // 19:00
  '19:00 = 7 uur', '19:01 = 1 over 7', '19:02 = 2 over 7', '19:03 = 3 over 7', '19:04 = 4 over 7', '19:05 = 5 over 7',
  '19:06 = 6 over 7', '19:07 = 7 over 7', '19:08 = 8 over 7', '19:09 = 9 over 7', '19:10 = 10 over 7', '19:11 = 11 over 7',
  '19:12 = 12 over 7', '19:13 = 13 over 7', '19:14 = 14 over 7', '19:15 = kwart over 7', '19:16 = 14 voor half 8', '19:17 = 13 voor half 8',
  '19:18 = 12 voor half 8', '19:19 = 11 voor half 8', '19:20 = 10 voor half 8', '19:21 = 9 voor half 8', '19:22 = 8 voor half 8', '19:23 = 7 voor half 8',
  '19:24 = 6 voor half 8', '19:25 = 5 voor half 8', '19:26 = 4 voor half 8', '19:27 = 3 voor half 8', '19:28 = 2 voor half 8', '19:29 = 1 voor half 8',
  '19:30 = half 8', '19:31 = 1 over half 8', '19:32 = 2 over half 8', '19:33 = 3 over half 8', '19:34 = 4 over half 8', '19:35 = 5 over half 8',
  '19:36 = 6 over half 8', '19:37 = 7 over half 8', '19:38 = 8 over half 8', '19:39 = 9 over half 8', '19:40 = 10 over half 8', '19:41 = 11 over half 8',
  '19:42 = 12 over half 8', '19:43 = 13 over half 8', '19:44 = 14 over half 8', '19:45 = kwart voor 8', '19:46 = 14 voor 8', '19:47 = 13 voor 8',
  '19:48 = 12 voor 8', '19:49 = 11 voor 8', '19:50 = 10 voor 8', '19:51 = 9 voor 8', '19:52 = 8 voor 8', '19:53 = 7 voor 8',
  '19:54 = 6 voor 8', '19:55 = 5 voor 8', '19:56 = 4 voor 8', '19:57 = 3 voor 8', '19:58 = 2 voor 8', '19:59 = 1 voor 8',
  // 20:00
  '20:00 = 8 uur', '20:01 = 1 over 8', '20:02 = 2 over 8', '20:03 = 3 over 8', '20:04 = 4 over 8', '20:05 = 5 over 8',
  '20:06 = 6 over 8', '20:07 = 7 over 8', '20:08 = 8 over 8', '20:09 = 9 over 8', '20:10 = 10 over 8', '20:11 = 11 over 8',
  '20:12 = 12 over 8', '20:13 = 13 over 8', '20:14 = 14 over 8', '20:15 = kwart over 8', '20:16 = 14 voor half 9', '20:17 = 13 voor half 9',
  '20:18 = 12 voor half 9', '20:19 = 11 voor half 9', '20:20 = 10 voor half 9', '20:21 = 9 voor half 9', '20:22 = 8 voor half 9', '20:23 = 7 voor half 9',
  '20:24 = 6 voor half 9', '20:25 = 5 voor half 9', '20:26 = 4 voor half 9', '20:27 = 3 voor half 9', '20:28 = 2 voor half 9', '20:29 = 1 voor half 9',
  '20:30 = half 9', '20:31 = 1 over half 9', '20:32 = 2 over half 9', '20:33 = 3 over half 9', '20:34 = 4 over half 9', '20:35 = 5 over half 9',
  '20:36 = 6 over half 9', '20:37 = 7 over half 9', '20:38 = 8 over half 9', '20:39 = 9 over half 9', '20:40 = 10 over half 9', '20:41 = 11 over half 9',
  '20:42 = 12 over half 9', '20:43 = 13 over half 9', '20:44 = 14 over half 9', '20:45 = kwart voor 9', '20:46 = 14 voor 9', '20:47 = 13 voor 9',
  '20:48 = 12 voor 9', '20:49 = 11 voor 9', '20:50 = 10 voor 9', '20:51 = 9 voor 9', '20:52 = 8 voor 9', '20:53 = 7 voor 9',
  '20:54 = 6 voor 9', '20:55 = 5 voor 9', '20:56 = 4 voor 9', '20:57 = 3 voor 9', '20:58 = 2 voor 9', '20:59 = 1 voor 9',
  // 21:00
  '21:00 = 9 uur', '21:01 = 1 over 9', '21:02 = 2 over 9', '21:03 = 3 over 9', '21:04 = 4 over 9', '21:05 = 5 over 9',
  '21:06 = 6 over 9', '21:07 = 7 over 9', '21:08 = 8 over 9', '21:09 = 9 over 9', '21:10 = 10 over 9', '21:11 = 11 over 9',
  '21:12 = 12 over 9', '21:13 = 13 over 9', '21:14 = 14 over 9', '21:15 = kwart over 9', '21:16 = 14 voor half 10', '21:17 = 13 voor half 10',
  '21:18 = 12 voor half 10', '21:19 = 11 voor half 10', '21:20 = 10 voor half 10', '21:21 = 9 voor half 10', '21:22 = 8 voor half 10', '21:23 = 7 voor half 10',
  '21:24 = 6 voor half 10', '21:25 = 5 voor half 10', '21:26 = 4 voor half 10', '21:27 = 3 voor half 10', '21:28 = 2 voor half 10', '21:29 = 1 voor half 10',
  '21:30 = half 10', '21:31 = 1 over half 10', '21:32 = 2 over half 10', '21:33 = 3 over half 10', '21:34 = 4 over half 10', '21:35 = 5 over half 10',
  '21:36 = 6 over half 10', '21:37 = 7 over half 10', '21:38 = 8 over half 10', '21:39 = 9 over half 10', '21:40 = 10 over half 10', '21:41 = 11 over half 10',
  '21:42 = 12 over half 10', '21:43 = 13 over half 10', '21:44 = 14 over half 10', '21:45 = kwart voor 10', '21:46 = 14 voor 10', '21:47 = 13 voor 10',
  '21:48 = 12 voor 10', '21:49 = 11 voor 10', '21:50 = 10 voor 10', '21:51 = 9 voor 10', '21:52 = 8 voor 10', '21:53 = 7 voor 10',
  '21:54 = 6 voor 10', '21:55 = 5 voor 10', '21:56 = 4 voor 10', '21:57 = 3 voor 10', '21:58 = 2 voor 10', '21:59 = 1 voor 10',
  // 22:00
  '22:00 = 10 uur', '22:01 = 1 over 10', '22:02 = 2 over 10', '22:03 = 3 over 10', '22:04 = 4 over 10', '22:05 = 5 over 10',
  '22:06 = 6 over 10', '22:07 = 7 over 10', '22:08 = 8 over 10', '22:09 = 9 over 10', '22:10 = 10 over 10', '22:11 = 11 over 10',
  '22:12 = 12 over 10', '22:13 = 13 over 10', '22:14 = 14 over 10', '22:15 = kwart over 10', '22:16 = 14 voor half 11', '22:17 = 13 voor half 11',
  '22:18 = 12 voor half 11', '22:19 = 11 voor half 11', '22:20 = 10 voor half 11', '22:21 = 9 voor half 11', '22:22 = 8 voor half 11', '22:23 = 7 voor half 11',
  '22:24 = 6 voor half 11', '22:25 = 5 voor half 11', '22:26 = 4 voor half 11', '22:27 = 3 voor half 11', '22:28 = 2 voor half 11', '22:29 = 1 voor half 11',
  '22:30 = half 11', '22:31 = 1 over half 11', '22:32 = 2 over half 11', '22:33 = 3 over half 11', '22:34 = 4 over half 11', '22:35 = 5 over half 11',
  '22:36 = 6 over half 11', '22:37 = 7 over half 11', '22:38 = 8 over half 11', '22:39 = 9 over half 11', '22:40 = 10 over half 11', '22:41 = 11 over half 11',
  '22:42 = 12 over half 11', '22:43 = 13 over half 11', '22:44 = 14 over half 11', '22:45 = kwart voor 11', '22:46 = 14 voor 11', '22:47 = 13 voor 11',
  '22:48 = 12 voor 11', '22:49 = 11 voor 11', '22:50 = 10 voor 11', '22:51 = 9 voor 11', '22:52 = 8 voor 11', '22:53 = 7 voor 11',
  '22:54 = 6 voor 11', '22:55 = 5 voor 11', '22:56 = 4 voor 11', '22:57 = 3 voor 11', '22:58 = 2 voor 11', '22:59 = 1 voor 11',
  // 23:00
  '23:00 = 11 uur', '23:01 = 1 over 11', '23:02 = 2 over 11', '23:03 = 3 over 11', '23:04 = 4 over 11', '23:05 = 5 over 11',
  '23:06 = 6 over 11', '23:07 = 7 over 11', '23:08 = 8 over 11', '23:09 = 9 over 11', '23:10 = 10 over 11', '23:11 = 11 over 11',
  '23:12 = 12 over 11', '23:13 = 13 over 11', '23:14 = 14 over 11', '23:15 = kwart over 11', '23:16 = 14 voor half 12', '23:17 = 13 voor half 12',
  '23:18 = 12 voor half 12', '23:19 = 11 voor half 12', '23:20 = 10 voor half 12', '23:21 = 9 voor half 12', '23:22 = 8 voor half 12', '23:23 = 7 voor half 12',
  '23:24 = 6 voor half 12', '23:25 = 5 voor half 12', '23:26 = 4 voor half 12', '23:27 = 3 voor half 12', '23:28 = 2 voor half 12', '23:29 = 1 voor half 12',
  '23:30 = half 12', '23:31 = 1 over half 12', '23:32 = 2 over half 12', '23:33 = 3 over half 12', '23:34 = 4 over half 12', '23:35 = 5 over half 12',
  '23:36 = 6 over half 12', '23:37 = 7 over half 12', '23:38 = 8 over half 12', '23:39 = 9 over half 12', '23:40 = 10 over half 12', '23:41 = 11 over half 12',
  '23:42 = 12 over half 12', '23:43 = 13 over half 12', '23:44 = 14 over half 12', '23:45 = kwart voor 12', '23:46 = 14 voor 12', '23:47 = 13 voor 12',
  '23:48 = 12 voor 12', '23:49 = 11 voor 12', '23:50 = 10 voor 12', '23:51 = 9 voor 12', '23:52 = 8 voor 12', '23:53 = 7 voor 12',
  '23:54 = 6 voor 12', '23:55 = 5 voor 12', '23:56 = 4 voor 12', '23:57 = 3 voor 12', '23:58 = 2 voor 12', '23:59 = 1 voor 12'
]);
