import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
    },
    section: {
        overflow: 'hidden',
    },
    sectionHeader: {
        fontSize: 13,
        fontWeight: '600',
        color: '#fff',
        marginLeft: 16,
        marginTop: 16,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    listItemContent: {
        flex: 1,
        marginLeft: 16,
    },
    listItemTitle: {
        fontSize: 17,
        color: '#FFFFFF',
    },
    listItemDescription: {
        fontSize: 14,
        color: '#ccc',
    },
    leftIcon: {
        marginRight: 16,
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        borderRadius: 10,
        marginHorizontal: 16,
        marginVertical: 8,
    },
    buttonIcon: {
        marginRight: 8,
    },
    buttonText: {
        fontSize: 17,
        fontWeight: '600',
    },
    deactivateButton: {
        backgroundColor: '#1E1E1E',
        borderWidth: 1,
        borderColor: '#fff',
    },
    deactivateButtonText: {
        color: '#fff',
    },
    deleteButton: {
        backgroundColor: 'rgb(255, 65, 65)',
    },
    deleteButtonText: {
        color: '#ffffff',
    },
    leftIcon: {
        color: 'rgb(255, 255, 255)',
        marginRight: 16,
    },
    rightIcon: {
        fontSize: 24,
        color: '#fff',
    },
      highlightedItem: {
        backgroundColor: '#3700B3',
      },
});