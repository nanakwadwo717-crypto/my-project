const photo = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;

export const media = {
  heroStudent: photo('5905709'),
  studentMath: photo('8500358'),
  studentScience: photo('8471835'),
  studentClassroom: photo('5212345'),
  studentDigital: photo('4145153'),
  teacherAfrican: photo('8617942'),
  teacherClassroom: photo('8613089'),
  teacherMath: photo('8617769'),
  videoPoster: photo('5905709'),
  videos: {
    collaborativeLearning: 'https://videos.pexels.com/video-files/7730006/7730006-hd_1920_1080_25fps.mp4',
    teacherLaptop: 'https://videos.pexels.com/video-files/5200029/5200029-hd_1920_1080_25fps.mp4',
    activeClassroom: 'https://videos.pexels.com/video-files/8617293/8617293-hd_1920_1080_25fps.mp4',
    teacherClass: 'https://videos.pexels.com/video-files/5198159/5198159-hd_1920_1080_25fps.mp4',
    teacherLesson: 'https://videos.pexels.com/video-files/8342240/8342240-hd_1920_1080_25fps.mp4',
  },
};
