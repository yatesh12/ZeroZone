// import React from 'react';
// import { View, Text, StyleSheet, ScrollView } from 'react-native';

// interface ComparisonTableProps {
//   plans: {
//     name: string;
//     price: string;
//     benefits: string[];
//   }[];
// }

// export default function ComparisonTable({ plans }: ComparisonTableProps) {
//   const allBenefits = Array.from(new Set(plans.flatMap(plan => plan.benefits)));

//   return (
//     <ScrollView horizontal style={styles.container}>
//       <View>
//         <View style={styles.headerRow}>
//           <View style={styles.featureCell}>
//             <Text style={styles.headerText}>Features</Text>
//           </View>
//           {plans.map((plan, index) => (
//             <View key={index} style={styles.planCell}>
//               <Text style={styles.headerText}>{plan.name}</Text>
//               <Text style={styles.priceText}>{plan.price}</Text>
//             </View>
//           ))}
//         </View>
//         {allBenefits.map((benefit, index) => (
//           <View key={index} style={styles.row}>
//             <View style={styles.featureCell}>
//               <Text>{benefit}</Text>
//             </View>
//             {plans.map((plan, planIndex) => (
//               <View key={planIndex} style={styles.planCell}>
//                 <Text>{plan.benefits.includes(benefit) ? '✓' : '-'}</Text>
//               </View>
//             ))}
//           </View>
//         ))}
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     marginHorizontal: 10,
//     marginBottom: 20,
//   },
//   headerRow: {
//     flexDirection: 'row',
//     borderBottomWidth: 1,
//     borderBottomColor: '#ccc',
//   },
//   row: {
//     flexDirection: 'row',
//   },
//   featureCell: {
//     width: 150,
//     padding: 10,
//     justifyContent: 'center',
//     backgroundColor: '#f0f0f0',
//   },
//   planCell: {
//     width: 120,
//     padding: 10,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   headerText: {
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
//   priceText: {
//     fontSize: 14,
//     color: '#4CAF50',
//   },
// });
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

interface ComparisonTableProps {
  plans: {
    name: string;
    price: string;
    benefits: string[];
  }[];
}

export default function ComparisonTable({ plans }: ComparisonTableProps) {
  const allBenefits = Array.from(new Set(plans.flatMap(plan => plan.benefits)));

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          <View style={styles.headerRow}>
            <View style={styles.featureCell}>
              <Text style={styles.headerText}>Features</Text>
            </View>
            {plans.map((plan, index) => (
              <View key={index} style={styles.planCell}>
                <Text style={styles.headerText}>{plan.name}</Text>
                <Text style={styles.priceText}>{plan.price}</Text>
              </View>
            ))}
          </View>
          {allBenefits.map((benefit, index) => (
            <View key={index} style={styles.row}>
              <View style={styles.featureCell}>
                <Text style={styles.featureText}>{benefit}</Text>
              </View>
              {plans.map((plan, planIndex) => (
                <View key={planIndex} style={styles.planCell}>
                  <Text style={styles.checkText}>
                    {plan.benefits.includes(benefit) ? '✓' : '-'}
                  </Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a1a1a',
    overflow: 'hidden',
    marginBottom:20,
  },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  row: {
    flexDirection: 'row',
  },
  featureCell: {
    width: 150,
    padding: 16,
    justifyContent: 'center',
    backgroundColor: '#2a2a2a',
  },
  planCell: {
    width: 120,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#ffffff',
  },
  priceText: {
    fontSize: 14,
    color: '#1DB954',
    marginTop: 4,
  },
  featureText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
  },
  checkText: {
    color: '#1DB954',
    fontSize: 16,
    fontWeight: 'bold',
  },
});


