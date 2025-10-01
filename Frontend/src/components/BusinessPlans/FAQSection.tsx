// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';

// const faqs = [
//   {
//     question: 'What is included in the Simple Business Profile?',
//     answer: 'The Simple Business Profile includes a basic listing on our platform with limited product uploads and standard customer support.',
//   },
//   {
//     question: 'Can I upgrade my plan later?',
//     answer: 'Yes, you can upgrade your plan at any time. Your new features will be available immediately after upgrading.',
//   },
//   {
//     question: 'Is there a refund policy?',
//     answer: 'We offer a 30-day money-back guarantee for all paid plans. If youre not satisfied, you can request a full refund within the first 30 days of your purchase.',
//   },
// ];

// export default function FAQSection() {
//   const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

//   const toggleExpand = (index: number) => {
//     setExpandedIndex(expandedIndex === index ? null : index);
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Frequently Asked Questions</Text>
//       {faqs.map((faq, index) => (
//         <View key={index} style={styles.faqItem}>
//           <TouchableOpacity
//             style={styles.questionContainer}
//             onPress={() => toggleExpand(index)}
//           >
//             <Text style={styles.question}>{faq.question}</Text>
//             <Ionicons
//               name={expandedIndex === index ? 'chevron-up' : 'chevron-down'}
//               size={24}
//               color="#3b5998"
//             />
//           </TouchableOpacity>
//           {expandedIndex === index && (
//             <Text style={styles.answer}>{faq.answer}</Text>
//           )}
//         </View>
//       ))}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     backgroundColor: '#fff',
//     marginHorizontal: 10,
//     marginBottom: 20,
//     borderRadius: 10,
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 15,
//   },
//   faqItem: {
//     marginBottom: 15,
//   },
//   questionContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   question: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     flex: 1,
//   },
//   answer: {
//     marginTop: 10,
//     fontSize: 14,
//     color: '#666',
//   },
// });

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const faqs = [
  {
    question: 'What is included in the Simple Business Profile?',
    answer: 'The Simple Business Profile includes a basic listing on our platform with limited product uploads and standard customer support.',
  },
  {
    question: 'Can I upgrade my plan later?',
    answer: 'Yes, you can upgrade your plan at any time. Your new features will be available immediately after upgrading.',
  },
  {
    question: 'Is there a refund policy?',
    answer: 'We offer a 30-day money-back guarantee for all paid plans. If youre not satisfied, you can request a full refund within the first 30 days of your purchase.',
  },
];

export default function FAQSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [animation] = useState(new Animated.Value(0));

  const toggleExpand = (index: number) => {
    if (expandedIndex === index) {
      Animated.timing(animation, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => setExpandedIndex(null));
    } else {
      setExpandedIndex(index);
      Animated.timing(animation, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Frequently Asked Questions</Text>
      {faqs.map((faq, index) => (
        <View key={index} style={styles.faqItem}>
          <TouchableOpacity
            style={styles.questionContainer}
            onPress={() => toggleExpand(index)}
          >
            <Text style={styles.question}>{faq.question}</Text>
            <Animated.View
              style={[
                styles.icon,
                {
                  transform: [
                    {
                      rotate: animation.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['0deg', '180deg'],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Ionicons name="chevron-down" size={24} color="#1DB954" />
            </Animated.View>
          </TouchableOpacity>
          {expandedIndex === index && (
            <Animated.View
              style={[
                styles.answerContainer,
                {
                  opacity: animation,
                  transform: [
                    {
                      translateY: animation.interpolate({
                        inputRange: [0, 1],
                        outputRange: [-20, 0],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Text style={styles.answer}>{faq.answer}</Text>
            </Animated.View>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    padding: 24,
    backgroundColor: '#121212',
    borderTopEndRadius:25,
    borderTopStartRadius:25
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 24,
  },
  faqItem: {
    marginBottom: 16,
  },
  questionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  question: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    flex: 1,
    marginRight: 16,
  },
  icon: {
    width: 24,
    height: 24,
  },
  answerContainer: {
    paddingTop: 12,
    paddingBottom: 8,
  },
  answer: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 20,
  },
});

