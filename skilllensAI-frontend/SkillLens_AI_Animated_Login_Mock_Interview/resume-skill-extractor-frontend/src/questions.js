import { roleName } from './analyzer.js';

// Three technical questions for each role in analyzer.js.
const BANK = {
  'Frontend Developer': ['What is the difference between props and state in React?', 'How do you make a web page responsive?', 'How does JavaScript handle asynchronous code such as an API call?'],
  'Full Stack Developer': ['How does data travel from a React form to the database?', 'What makes an API RESTful?', 'How would you keep a user logged in securely?'],
  'Backend Developer': ['What is the difference between GET, POST, PUT and DELETE?', 'What is a database index and when would you use it?', 'How would you handle errors in an API?'],
  'Java Developer': ['Explain the four principles of object-oriented programming with an example.', 'What is the difference between an ArrayList and a LinkedList?', 'What is dependency injection in Spring?'],
  'Python Developer': ['What is the difference between a list and a tuple?', 'What are decorators in Python?', 'How would you build a simple REST API with Flask or Django?'],
  'Data Analyst': ['How do you handle missing values and duplicate records in a dataset?', 'What is the difference between an inner join and a left join in SQL?', 'How would you explain a data insight to a non-technical person?'],
  'Data Scientist / ML Engineer': ['What is overfitting and how do you reduce it?', 'What is the difference between supervised and unsupervised learning?', 'When would you use precision instead of accuracy?'],
  'DevOps / Cloud Engineer': ['What is the difference between a container and a virtual machine?', 'Describe the stages of a CI/CD pipeline.', 'How would you investigate a server that has become slow?'],
  'Android Developer': ['Explain the Android activity lifecycle.', 'How do you call an API without freezing the screen?', 'Where would you store data on the device, and why?'],
  'Mobile App Developer': ['What is the difference between a stateless and a stateful widget or component?', 'How do you manage state in a mobile app?', 'How should an app behave when there is no internet?'],
  'QA / Test Engineer': ['What is the difference between a test case and a test scenario?', 'What is regression testing?', 'How would you report a bug clearly?'],
  'UI/UX Designer': ['What is the difference between UI and UX?', 'How do you test a design with users?', 'How do you make a design accessible?'],
  'Cyber Security Analyst': ['What is the difference between symmetric and asymmetric encryption?', 'What is SQL injection and how is it prevented?', 'What would you do first after noticing a suspicious login?'],
  'Embedded Systems Engineer': ['What is the difference between a microprocessor and a microcontroller?', 'What is an interrupt and why is it used?', 'Compare UART, SPI and I2C communication.'],
  'VLSI Design Engineer': ['What is the difference between a latch and a flip-flop?', 'What are blocking and non-blocking assignments in Verilog?', 'What are setup time and hold time?'],
  'IoT Engineer': ['Explain the main layers of an IoT system.', 'Why is MQTT often used in IoT?', 'How would you connect a sensor and send its readings to the cloud?'],
  'Electronics Engineer (ECE)': ['What is the difference between a BJT and a MOSFET?', 'What are the ideal characteristics of an op-amp?', 'State the sampling theorem and explain why it matters.'],
  'Automation Engineer': ['What is a PLC and how does its scan cycle work?', 'What is the difference between PLC, SCADA and HMI?', 'How does a VFD control the speed of a motor?'],
  'Electrical Engineer (EEE)': ['Explain the working principle of a transformer.', 'Why does an induction motor need a starter?', 'What is the difference between a fuse, an MCB and a relay?']
};
const GENERAL = ['Which skills make you suitable for this role?', 'How do you learn a new tool or technology?', 'Describe a time you worked in a team to finish a task.'];

export function questionsFor(role) {
  return [
    `Tell me about yourself and why you are interested in the ${role} role.`,
    'Describe a project you have worked on and explain your contribution.',
    ...(BANK[roleName(role)] || GENERAL)
  ];
}
