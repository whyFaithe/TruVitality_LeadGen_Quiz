import React from 'react';
import { motion } from 'framer-motion';

const ResultsBlock = ({ result, otherMatchClick }) => {
  const { imageLink, 
         productName,
         leadSentence, 
         description, 
         affLink,
         features } = result;

  return (
    <div className="results-container">
      <div className="result-content">
        <p className="results-title">Your perfect match is...</p>
        <h2 className="results-subtitle" aria-live="polite">{`The "${productName}"`}</h2>
        <img className="result-img" src={imageLink} alt="" />
        <p className="result-lead_sentence">{leadSentence}</p>
        <p className="result-description">{description}</p>
        <ul className="result-list">
          {features.map((feature, index) => (
            <li key={index}>
              {feature}
            </li>
          ))}
        </ul>
      </div>
      <div className="quiz-btn-container">
        <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          className="aff-btn" href={affLink}>
          Shop Your Match Now!
         </motion.a>
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="new-match-btn" 
            onClick={otherMatchClick}>
            <i aria-hidden="true" className="fas fa-random"></i>
            Find Another Match
        </motion.button>
      </div>
    </div>
  );
};

export default ResultsBlock;

