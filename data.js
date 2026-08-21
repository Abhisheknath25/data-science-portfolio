import { createIcons, icons } from 'lucide';

export const skills = {
  "Programming": [
    { name: 'Python', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
    { name: 'SQL', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/87/Sql_data_base_with_logo.png' }
  ],
  "Data Science": [
    { name: 'Pandas', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg' },
    { name: 'NumPy', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg' },
    { name: 'Data Cleaning', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>' },
    { name: 'Data Preprocessing', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>' },
    { name: 'Exploratory Data Analysis', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' },
    { name: 'Data Visualization', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>' },
    { name: 'Feature Engineering', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>' }
  ],
  "Machine Learning": [
    { name: 'Scikit-learn', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg' },
    { name: 'Classification', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>' },
    { name: 'Regression', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>' },
    { name: 'Linear Regression', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="20" x2="20" y2="4"></line><circle cx="6" cy="16" r="1.5"></circle><circle cx="18" cy="8" r="1.5"></circle></svg>' },
    { name: 'Logistic Regression', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>' },
    { name: 'KNN', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>' },
    { name: 'Random Forest', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>' },
    { name: 'XGBoost', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>' },
    { name: 'Model Evaluation', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>' }
  ],
  "AI / Deep Learning": [
    { name: 'TensorFlow', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg' },
    { name: 'Keras', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/keras/keras-original.svg' },
    { name: 'CNN', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>' },
    { name: 'NLP', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>' }
  ],
  "Tools": [
    { name: 'Git', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
    { name: 'GitHub', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg' },
    { name: 'Jupyter Notebook', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original.svg' },
    { name: 'VS Code', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' }
  ],
  "Deployment": [
    { name: 'Streamlit', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg' },
    { name: 'REST API', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>' },
    { name: 'Machine Learning Model Deployment', svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>' }
  ]
};

export const projects = [
  {
    title: 'Fraud Detection System',
    description: 'Machine learning system for detecting potentially fraudulent transactions from imbalanced transaction data.',
    image: './assets/fraud_detection.jpg',
    tech: ['Python', 'Scikit-learn', 'XGBoost', 'Random Forest', 'SMOTE'],
    highlights: [
      'Data preprocessing',
      'Handling imbalanced data using SMOTE',
      'Model training',
      'Model comparison',
      'Model evaluation'
    ],
    github: 'https://github.com/Abhisheknath25/-fraud-detection',
    demo: 'https://fraud-detection-api-zttp.onrender.com'
  },
  {
    title: 'House Price Prediction',
    description: 'Machine learning regression model for predicting house prices from property features.',
    image: './assets/linear_regression.png',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Linear Regression'],
    highlights: [
      'Data preprocessing',
      'Feature preparation',
      'Exploratory data analysis',
      'Data visualization',
      'Linear Regression',
      'Model evaluation'
    ],
    github: 'https://github.com/Abhisheknath25/PRODIGY_ML_01.git'
  },
  {
    title: 'Movie Recommendation System',
    description: 'Recommendation system using collaborative filtering and similarity-based techniques to recommend movies.',
    image: './assets/movie_recommendation.jpg',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'KNN'],
    highlights: [
      'Data preprocessing',
      'Exploratory data analysis',
      'Collaborative filtering',
      'K-Nearest Neighbors',
      'Cosine similarity',
      'Recommendation generation'
    ],
    github: 'https://github.com/Abhisheknath25/Movie-Recommendation-System.git'
  },
  {
    title: 'NLP Emotion Analysis',
    description: 'Natural Language Processing model to analyze emotions and sentiment from text data.',
    image: './assets/nlp_emotion.jpg',
    tech: ['Python', 'NLP', 'Machine Learning', 'TF-IDF'],
    highlights: [
      'Text preprocessing',
      'Natural Language Processing',
      'TF-IDF',
      'Machine learning classification',
      'Emotion prediction'
    ],
    github: 'https://github.com/Abhisheknath25/NLP-emotion-analysis.git'
  },
  {
    title: 'CNN Digit Recognizer',
    description: 'Convolutional Neural Network model for recognizing handwritten digits using deep learning.',
    image: './assets/cnn_digit.jpg',
    tech: ['Python', 'TensorFlow', 'Keras', 'CNN'],
    highlights: [
      'Image preprocessing',
      'CNN',
      'TensorFlow/Keras',
      'Model training',
      'Digit prediction'
    ],
    github: 'https://github.com/Abhisheknath25/CNN-Digit-Recognizer.git'
  },
  {
    title: 'Customer Segmentation',
    description: 'Segment Retail Customers Using K-Means. Applies clustering algorithms to discover hidden patterns in retail data.',
    image: './assets/customer_segmentation.png',
    tech: ['Python', 'K-Means', 'NumPy'],
    github: 'https://github.com/Abhisheknath25/PRODIGY_ML_02'
  },
  {
    title: 'Cat vs Dog Classifier',
    description: 'Support Vector Machine (SVM) combined with OpenCV to accurately classify images of cats and dogs.',
    image: './assets/cat_dog_classifier.png',
    tech: ['Python', 'OpenCV', 'SVM'],
    github: 'https://github.com/Abhisheknath25/PRODIGY_ML_03'
  },
  {
    title: 'Hand Gesture Recognition',
    description: 'A deep learning-based hand gesture recognition system for intuitive human-computer interaction.',
    image: './assets/hand_gesture.png',
    tech: ['Python', 'TensorFlow', 'Deep Learning'],
    github: 'https://github.com/Abhisheknath25/PRODIGY_ML_04'
  },
  {
    title: 'Artificial Neural Networks',
    description: 'Deep Learning project exploring Artificial Neural Networks (ANN) architecture.',
    image: './assets/ann_project.jpg',
    tech: ['Python', 'Deep Learning', 'ANN'],
    github: 'https://github.com/Abhisheknath25/Ann-Project'
  }
];

export const contacts = [
  { 
    name: 'Email', 
    url: 'mailto:nathabhisek018@gmail.com', 
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>` 
  },
  { 
    name: 'GitHub', 
    url: 'https://github.com/Abhisheknath25', 
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.5-1.4 6.5-7a4.6 4.6 0 0 0-1.39-3.23 4.2 4.2 0 0 0 -.1-3.2s-1.1-.35-3.5 1.3a12 12 0 0 0-6 0C6.1 1.05 5 1.4 5 1.4a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 3.5 7.82c0 5.6 3.35 6.65 6.5 7a4.8 4.8 0 0 0-1 2.98V22"/><path d="M3 20s-1 0-1-2"/></svg>` 
  },
  { 
    name: 'LinkedIn', 
    url: 'https://www.linkedin.com/in/abhisheknath18', 
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>` 
  }
];
