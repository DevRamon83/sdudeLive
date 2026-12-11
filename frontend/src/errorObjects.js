export const missingType = [
  {
    id: "username",
    label: "Enter your username",
    type: "text",
  },
  {
    id: "email",
    label: "Enter your email",
  },
  {
    id: "password",
    label: "Enter your password",
    type: "password",
  },
];

export const missingId = [
  {
    type: "text",
  },
  {
    id: "email",
    label: "Enter your email",
    type: "email",
  },
  {
    id: "password",
    label: "Enter your password",
    type: "password",
  },
];

export const invalidCall = [
  {
    id: "username",
    label: "Enter your username",
    type: "text",
  },
  {
    id: "email",
    label: "Enter your email",
    type: "email",
  },
  {
    id: "password",
    label: "Enter your password",
    type: "password",
  },
];

export const invalidType = [
  {
    id: "username",
    label: "Enter your username",
    type: "text",
    placeholder: "john.smith",
  },
  {
    id: "email",
    label: "Enter your email",
    type: "email",
    placeholder: 5,
  },
  {
    id: "password",
    label: "Enter your password",
    type: "password",
    placeholder: "myStr0ngPassw0rd!",
  },
];

export const idCollision = [
  {
    id: "username",
    label: "Enter your username",
    type: "text",
    placeholder: "john.smith",
  },
  {
    id: "email",
    label: "Enter your email",
    type: "email",
    placeholder: "john.smith@gmail.com",
  },
  {
    id: "username",
    label: "Enter your username",
    type: "number",
    placeholder: "myStr0ngPassw0rd!",
  },
];

export const nestedIdCollision = [
  {
    id: "username",
    label: "Enter your username",
    type: "text",
    placeholder: "john.smith",
  },
  {
    id: "email",
    label: "Enter your email",
    type: "email",
    placeholder: "john.smith@gmail.com",
  },
  {
    options: {
      ids: ["username", "movie", "fitness"],
      labels: ["music", "movie", "fitness"],
    },
    type: "radio",
    title: "What are your hobbies?",
    name: "hobbies",
  },
];

export const multipleNested = [
  {
    id: "username",
    label: "Enter your username",
    type: "text",
    placeholder: "john.smith",
  },
  {
    options: {
      ids: ["football", "fitness", "basket"],
      labels: ["football", "fitness", "basket"],
    },
    type: "checkbox",
    title: "What are your favorite sports?",
    name: "sports",
  },
  {
    options: {
      ids: ["music", "movie", "fitness"],
      labels: ["music", "movie", "fitness"],
    },
    type: "radio",
    title: "What are your hobbies?",
    name: "hobbies",
  },
];

export const internalCollision = [
  {
    id: "username",
    label: "Enter your username",
    type: "text",
    placeholder: "john.smith",
  },
  {
    id: "userType",
    type: "select",
    options: ["teacher", "teacher"],
    labels: ["teacher", "student"],
  },
];

export const missingOptions = [
  {
    id: "username",
    label: "Enter your username",
    type: "text",
    placeholder: "john.smith",
  },
  {
    type: "radio",
    title: "What are your hobbies?",
    name: "hobbies",
  },
];

export const missingIds = [
  {
    id: "username",
    label: "Enter your username",
    type: "text",
    placeholder: "john.smith",
  },
  {
    options: {
      labels: ["music", "movie", "fitness"],
    },
    type: "radio",
    title: "What are your hobbies?",
    name: "hobbies",
  },
];

export const misalignment = [
  {
    id: "username",
    label: "Enter your username",
    type: "text",
    placeholder: "john.smith",
  },
  {
    options: {
      ids: ["music", "movie", "fitness"],
      labels: ["music", "movie"],
    },
    type: "radio",
    title: "What are your hobbies?",
    name: "hobbies",
  },
];
