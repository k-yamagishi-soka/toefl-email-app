// problems.js
// 全25問（問題1〜25）のTOEFL型 Email Writing 課題データ

window.PROBLEMS = [
  // ================= Stage 1: Elementary (Lv.1-5) =================
  {
    id: 1,
    stage: "Elementary",
    title: "図書館の開館時間",
    to: "Ms. Miller, Library Staff",
    subject: "Question about Library Hours",
    situation: "You want to study at the university library this Sunday. However, you do not know when the library opens or closes on Sundays. You also want to know if you need your student ID card and if you can bring a bottle of water inside.",
    reqs: [
      "Ask what time the library opens and closes this Sunday.",
      "Ask if you need your student ID card to enter.",
      "Ask if you are allowed to bring water into the study area."
    ]
  },
  {
    id: 2,
    stage: "Elementary",
    title: "食堂のメニュー確認",
    to: "Mr. Brown, Cafeteria Manager",
    subject: "Question about Lunch at the Cafeteria",
    situation: "You want to eat lunch at the school cafeteria tomorrow with a friend who does not eat meat. You are not sure when lunch is served, if there are vegetarian options, or how to pay.",
    reqs: [
      "Ask what time lunch starts and ends tomorrow.",
      "Ask if the cafeteria has vegetarian food options.",
      "Ask if you can pay with a credit card or only cash."
    ]
  },
  {
    id: 3,
    stage: "Elementary",
    title: "クラブ活動の見学",
    to: "Mr. Sato, Soccer Club Coach",
    subject: "Question about Saturday Practice",
    situation: "You want to join the soccer club practice this Saturday to see what it is like. However, you do not know the starting time, the location, or what you need to bring.",
    reqs: [
      "Ask what time the practice starts this Saturday.",
      "Ask where the practice will be held.",
      "Ask if you need to bring a ball and water."
    ]
  },
  {
    id: 4,
    stage: "Elementary",
    title: "学生証の再発行",
    to: "Ms. Tanaka, Student Affairs Office",
    subject: "Question about Getting a New Student ID Card",
    situation: "You lost your student ID card yesterday and need to get a new one. You do not know where to go, what to bring, or how long it takes to get a new card.",
    reqs: [
      "Ask where the office for student ID cards is located.",
      "Ask what documents or photos you need to bring.",
      "Ask how many days it takes to receive the new card."
    ]
  },
  {
    id: 5,
    stage: "Elementary",
    title: "語学センターの予約",
    to: "Ms. White, Language Center Staff",
    subject: "Question about Using the Language Center",
    situation: "You want to practice speaking English at the university's Language Center next week. You are not sure which days it is open, how long you can stay, or if you need a reservation.",
    reqs: [
      "Ask which days of the week the Language Center is open.",
      "Ask how long one study session lasts.",
      "Ask if you need to make a reservation before going."
    ]
  },

  // ================= Stage 2: Pre-Intermediate (Lv.6-10) =================
  {
    id: 6,
    stage: "Pre-Intermediate",
    title: "講義の欠席連絡",
    to: "Prof. Green, Biology Department",
    subject: "Absence from Today's Class",
    situation: "You have a fever today, so you cannot attend Professor Green's biology class this afternoon. You want to let him know why you will be absent and make sure you do not miss any important work.",
    reqs: [
      "Explain that you are sick and cannot attend today's class.",
      "Ask how you can get the handouts from today's lesson.",
      "Ask if there is any homework you need to finish before the next class."
    ]
  },
  {
    id: 7,
    stage: "Pre-Intermediate",
    title: "忘れ物の問い合わせ",
    to: "Mr. Clark, Gymnasium Manager",
    subject: "Lost Water Bottle in the Gymnasium",
    situation: "You played basketball in the school gymnasium yesterday after school. When you got home, you realized that you left your blue metal water bottle on a bench near the entrance.",
    reqs: [
      "Tell him when and where you think you lost the water bottle.",
      "Describe what the water bottle looks like (color and material).",
      "Ask how you can pick it up if it has been found."
    ]
  },
  {
    id: 8,
    stage: "Pre-Intermediate",
    title: "テスト日の確認",
    to: "Ms. Lee, English Instructor",
    subject: "Question about the Midterm Exam",
    situation: "You missed the last five minutes of English class yesterday when Ms. Lee talked about the midterm exam. You want to confirm the details of the exam so you can prepare properly.",
    reqs: [
      "Ask for the exact date, time, and room for the midterm exam.",
      "Ask if you are allowed to bring a dictionary to the test.",
      "Ask if there is a make-up test in case a student is sick on that day."
    ]
  },
  {
    id: 9,
    stage: "Pre-Intermediate",
    title: "学習室の予約依頼",
    to: "Ms. Garcia, Library Reservation Desk",
    subject: "Request to Reserve a Group Study Room",
    situation: "You and three classmates need a quiet room to practice a presentation together next Wednesday from 2:00 PM to 4:00 PM. You would also like to use a projector during your practice.",
    reqs: [
      "Tell her the date, time, and number of people in your group.",
      "Ask if you can borrow a projector for the room.",
      "Ask how you will know if your reservation is confirmed."
    ]
  },
  {
    id: 10,
    stage: "Pre-Intermediate",
    title: "課題の提出方法",
    to: "Dr. Hall, History Department",
    subject: "Problem Submitting My History Essay",
    situation: "Your history essay is due tonight at 11:59 PM. However, when you tried to upload your file to the school's online system, an error message appeared and you could not submit it.",
    reqs: [
      "Explain the technical problem you had with the online system.",
      "Ask if you can send the essay by email instead so it is not late.",
      "Ask him to let you know once he receives your email."
    ]
  },

  // ================= Stage 3: Intermediate (Lv.11-15) =================
  {
    id: 11,
    stage: "Intermediate",
    title: "本の返却期限延長",
    to: "Ms. Davis, Library Manager",
    subject: "Request to Extend Book Return Date",
    situation: "You borrowed two history books from the school library for a class project, and they are due this Friday. However, your teacher extended the project deadline because several students were absent, so you need the books for a few more days. You are also worried about paying a late fee.",
    reqs: [
      "Explain why you cannot return the books by this Friday.",
      "Ask if it is possible to extend the due date until next Tuesday.",
      "Check whether returning them next Tuesday will result in a late fee."
    ]
  },
  {
    id: 12,
    stage: "Intermediate",
    title: "プレゼン日程の変更",
    to: "Prof. Taylor, Seminar Advisor",
    subject: "Request to Change My Presentation Date",
    situation: "You are scheduled to give a class presentation next Thursday. However, you were recently chosen to join an official school debate tournament on the same day, so you cannot attend the seminar.",
    reqs: [
      "Explain why you cannot give your presentation next Thursday.",
      "Ask if you could move your presentation to another day next week or the following week.",
      "Ask if there are any special instructions or changes you should keep in mind."
    ]
  },
  {
    id: 13,
    stage: "Intermediate",
    title: "ボランティアのシフト変更",
    to: "Ms. Henderson, Event Coordinator",
    subject: "Request to Change Volunteer Shift",
    situation: "You signed up to volunteer at the university's International Day event this Saturday morning from 9:00 AM to 12:00 PM. However, an urgent family matter came up, and you cannot arrive at campus until noon. You still want to help out during the afternoon.",
    reqs: [
      "Explain that an urgent family matter prevents you from working the morning shift.",
      "Ask if you can switch to the afternoon shift starting at 12:30 PM.",
      "Ask if there is anything you can prepare in advance to help the event go smoothly."
    ]
  },
  {
    id: 14,
    stage: "Intermediate",
    title: "課外活動の予算申請",
    to: "Mr. Yamada, Student Council Advisor",
    subject: "Inquiry About Funding for the Photography Club Exhibition",
    situation: "You are the leader of the Photography Club. Your club wants to hold a photo exhibition next month to share student artwork with the school community. To do this, you need funding from the student council for printing photos and buying display boards.",
    reqs: [
      "Briefly explain the purpose and details of the photo exhibition.",
      "Explain why the club needs funding and what the money will be used for.",
      "Ask when the application form for the funding is due."
    ]
  },
  {
    id: 15,
    stage: "Intermediate",
    title: "推薦状の執筆依頼",
    to: "Mr. Roberts, Homeroom Teacher",
    subject: "Request for a Letter of Recommendation",
    situation: "You are planning to apply for a summer study-abroad program in Canada, and the application requires a letter of recommendation from a teacher who knows you well. The deadline to submit the letter is in three weeks.",
    reqs: [
      "Briefly describe the study-abroad program you are applying for.",
      "Politely ask if he would be willing to write a recommendation letter and mention the deadline.",
      "Offer to meet with him or send your resume and application details to help him write it."
    ]
  },

  // ================= Stage 4: Upper-Intermediate (Lv.16-20) =================
  {
    id: 16,
    stage: "Upper-Intermediate",
    title: "オフィスアワーの打診",
    to: "Dr. Adams, Psychology Department",
    subject: "Request to Schedule an Office Hours Appointment",
    situation: "You are currently working on your midterm research paper for Dr. Adams's psychology class. Although you have read the assigned articles carefully, you are having difficulty narrowing down your research question and connecting it to the theories discussed in lecture. You would like to meet with him during his office hours to ask for guidance.",
    reqs: [
      "Briefly explain the specific challenges you are facing with your research paper.",
      "Suggest two or three possible days and times next week when you are available to meet.",
      "Ask if there are any additional readings or drafts you should prepare before the meeting."
    ]
  },
  {
    id: 17,
    stage: "Upper-Intermediate",
    title: "グループ課題のトラブル相談",
    to: "Prof. Nelson, Sociology Department",
    subject: "Concern Regarding Group Project Progress",
    situation: "You are part of a four-student team working on a major presentation due in ten days. Three members have already completed their research sections and shared their slides. However, the fourth member has missed the last two meetings and has not responded to several messages, leaving an important part of the project unfinished.",
    reqs: [
      "Objectively report the situation regarding the missing member's work and lack of communication.",
      "Explain the steps your team has already taken to reach out and keep the project moving forward.",
      "Ask for his advice on how to proceed and how this issue might affect the group's final evaluation."
    ]
  },
  {
    id: 18,
    stage: "Upper-Intermediate",
    title: "キャンパス施設の改善提案",
    to: "Mr. Foster, Director of Campus Facilities",
    subject: "Suggestions for Improving the Third-Floor Study Lounge",
    situation: "You frequently use the study lounge on the third floor of the main building to prepare for exams. Recently, you noticed that the lounge has become very noisy because it is right next to a busy hallway, and there are not enough power outlets for students using laptops.",
    reqs: [
      "Clearly describe the two main issues students are experiencing in the study lounge.",
      "Propose practical solutions (such as installing acoustic panels, quiet-zone signs, or additional power strips).",
      "Politely ask if the facilities team could consider these suggestions and share any updates."
    ]
  },
  {
    id: 19,
    stage: "Upper-Intermediate",
    title: "インターンシップ面接の日程調整",
    to: "Ms. Carter, Recruiting Coordinator",
    subject: "Request to Reschedule Internship Interview",
    situation: "You were recently invited to an online interview for a summer marketing internship next Tuesday at 2:00 PM. You are very excited about the opportunity, but you have a mandatory final exam scheduled at the exact same time and cannot move it.",
    reqs: [
      "Express your sincere gratitude for the interview invitation and your enthusiasm for the position.",
      "Explain the conflict with your mandatory final exam.",
      "Propose two or three alternative dates and times later that week for the interview."
    ]
  },
  {
    id: 20,
    stage: "Upper-Intermediate",
    title: "学会・イベント参加の費用補助",
    to: "Dr. Kim, Dean of Undergraduate Studies",
    subject: "Inquiry Regarding Travel Grant for Student Research Conference",
    situation: "Your independent research project has been selected for a poster presentation at a regional undergraduate conference next month. You would like to attend to gain feedback from experts and represent your university, but the train fare and registration fee are expensive.",
    reqs: [
      "Explain the significance of the conference and the honor of having your research selected.",
      "Politely inquire about applying for a student travel grant to help cover the expenses.",
      "Ask what documentation or post-conference report is required if the grant is approved."
    ]
  },

  // ================= Stage 5: Advanced (Lv.21-25) =================
  {
    id: 21,
    stage: "Advanced",
    title: "奨学金の継続条件に関する照会",
    to: "Ms. Morgan, Scholarship Committee",
    subject: "Inquiry Regarding Scholarship Renewal Eligibility",
    situation: "You are a current recipient of a university academic scholarship that requires students to complete 15 credits per semester. Due to a required laboratory course being canceled this semester, you are currently enrolled in only 14 credits. You plan to take an extra 3-credit seminar next semester to make up the difference.",
    reqs: [
      "Explain why you are enrolled in fewer than 15 credits this semester.",
      "Outline your plan to take an additional course next semester.",
      "Request confirmation that this temporary reduction will not jeopardize your scholarship renewal."
    ]
  },
  {
    id: 22,
    stage: "Advanced",
    title: "論文投稿の遅延と特例申請",
    to: "Prof. Bennett, Editor-in-Chief of the Student Research Journal",
    subject: "Request for Brief Extension on Final Manuscript Submission",
    situation: "Your research paper has been conditionally accepted for publication, with final revisions due this Wednesday. However, while re-running your statistical analysis, you discovered a minor coding error that requires you to verify your data sets before finalizing the tables. You estimate that this verification will take two additional days.",
    reqs: [
      "Explain the unexpected issue discovered during your final data verification.",
      "Propose a revised submission date (this Friday) and ask if this extension is acceptable.",
      "Confirm that the paper will still be included in the upcoming publication issue."
    ]
  },
  {
    id: 23,
    stage: "Advanced",
    title: "共同研究のスケジュール調整",
    to: "Dr. Patel, Lead Researcher",
    subject: "Update on Laboratory Testing Schedule and Proposed Adjustment",
    situation: "You are part of a joint research team conducting water-quality experiments, and your phase of testing is scheduled to finish next Tuesday. However, a key spectrophotometer in your lab malfunctioned yesterday and is currently under repair until Thursday. In the meantime, you can begin drafting the literature review and organizing the preliminary data so that the project stays on track.",
    reqs: [
      "Report the equipment malfunction and its expected repair timeline.",
      "Propose completing the literature review and data organization first as an alternative plan.",
      "Ask for confirmation on whether this adjustment is acceptable and if it affects the overall project deadline."
    ]
  },
  {
    id: 24,
    stage: "Advanced",
    title: "成績評価の再確認（再査読）依頼",
    to: "Dr. Wright, Course Coordinator",
    subject: "Respectful Request for Clarification on Final Essay Grade",
    situation: "You recently received your grade for the final research essay in Dr. Wright's seminar and noticed that your score was lower than expected in the \"evidence and citation\" category, even though you included all required peer-reviewed sources according to the syllabus rubric. You would like to understand which specific aspect did not meet expectations and whether the section could be reviewed again.",
    reqs: [
      "Politely explain the discrepancy between your expectation based on the rubric and the score received.",
      "Request clarification on the grading criteria and ask if a brief review of that section is possible.",
      "Express interest in scheduling a short meeting during office hours to discuss the feedback."
    ]
  },
  {
    id: 25,
    stage: "Advanced",
    title: "研究助成金申請書の段階提出",
    to: "Dr. Eleanor Vance, Chair of the Undergraduate Research Committee",
    subject: "Inquiry Regarding Research Grant Proposal Submission",
    situation: "You are preparing to submit a funding proposal for an independent environmental research project before the upcoming deadline this Friday at 5:00 PM. During the final review, you discovered that one of your collaborating faculty members is currently attending an international conference and will be unable to sign the required letter of endorsement until next Monday morning. All other sections of your proposal, including the budget breakdown and methodology, are complete and ready for review.",
    reqs: [
      "Explain the unexpected delay regarding the faculty endorsement letter and clarify that the rest of the application is complete.",
      "Propose submitting the main proposal by Friday's deadline and forwarding the signed letter on Monday, asking if this exception is permissible.",
      "Request confirmation that this staggered submission will not negatively affect your eligibility or the evaluation of your proposal."
    ]
  }
];
