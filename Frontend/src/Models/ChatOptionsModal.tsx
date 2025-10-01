// import React from 'react';
// import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';

// interface ChatOptionsModalProps {
//   isVisible: boolean;
//   onClose: () => void;
//   onPin: () => void;
//   onDelete: () => void;
//   onMuteToggle: () => void;
//   isPinned: boolean;
//   isMuted: boolean;
// }

// const ChatOptionsModal: React.FC<ChatOptionsModalProps> = ({
//   isVisible,
//   onClose,
//   onPin,
//   onDelete,
//   onMuteToggle,
//   isPinned,
//   isMuted,
// }) => {
//   return (
//     <View>
//     <Modal
//       animationType="slide"
//       transparent={true}
//       visible={isVisible}
//       onRequestClose={onClose}
//     >
//       <View style={styles.centeredView}>
//         <View style={styles.modalView}>
//           <TouchableOpacity style={styles.option} onPress={onPin}>
//             <Ionicons name={isPinned ? "pin-off" : "pin"} size={24} color="black" />
//             <Text style={styles.optionText}>{isPinned ? 'Unpin' : 'Pin'}</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.option} onPress={onMuteToggle}>
//             <Ionicons name={isMuted ? "volume-high" : "volume-mute"} size={24} color="black" />
//             <Text style={styles.optionText}>{isMuted ? 'Unmute' : 'Mute'}</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.option} onPress={onDelete}>
//             <Ionicons name="trash-outline" size={24} color="red" />
//             <Text style={[styles.optionText, { color: 'red' }]}>Delete</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.closeButton} onPress={onClose}>
//             <Text style={styles.closeButtonText}>Close</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </Modal>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   centeredView: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     justifyContent:"flex-end"
//   },
//   modalView: {
//     backgroundColor: 'white',
//     borderRadius: 20,
//     padding: 35,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 4,
//     elevation: 5,
//   },
//   option: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   optionText: {
//     marginLeft: 10,
//     fontSize: 18,
//   },
//   closeButton: {
//     marginTop: 20,
//     backgroundColor: '#2196F3',
//     borderRadius: 20,
//     padding: 10,
//     elevation: 2,
//   },
//   closeButtonText: {
//     color: 'white',
//     fontWeight: 'bold',
//     textAlign: 'center',
//   },
// });

// export default ChatOptionsModal;
import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ChatOptionsModalProps {
  isVisible: boolean;
  onClose: () => void;
  onPin: () => void;
  onDelete: () => void;
  onMuteToggle: () => void;
  isPinned: boolean;
  isMuted: boolean;
}

const ChatOptionsModal: React.FC<ChatOptionsModalProps> = ({
  isVisible,
  onClose,
  onPin,
  onDelete,
  onMuteToggle,
  isPinned,
  isMuted,
}) => {
  return (
    <View>
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.centeredView}>
          <TouchableWithoutFeedback>
            <View style={styles.modalView}>
              <TouchableOpacity style={styles.option} onPress={onPin}>
                <Text style={styles.optionText}>{isPinned ? 'Unpin' : 'Pin'}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.option} onPress={onMuteToggle}>
                <Text style={styles.optionText}>{isMuted ? 'Unmute' : 'Mute'}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.option} onPress={onDelete}>
                <Text style={[styles.optionText, { color: 'red' }]}>Delete</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent:"flex-end"
  },
  modalView: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  option: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  optionText: {
    marginLeft: 10,
    fontSize: 18,
  },
});

export default ChatOptionsModal;
