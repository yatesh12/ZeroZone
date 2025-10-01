import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingVertical: 5,
        backgroundColor: '#fff',
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    iconButton: {
        padding: 8,
    },
    cartButton: {
        padding: 8,
        position: 'relative',
    },
    cartBadge: {
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: '#FF4B55',
        borderRadius: 10,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cartBadgeText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    imageContainer: {
        height: width,
    },
    mainImage: {
        width: width,
        height: width,
        resizeMode: 'cover',
    },
    thumbnailContainer: {
        position: 'absolute',
        left: 16,
        top: 16,
        gap: 8,
    },
    thumbnail: {
        width: 48,
        height: 48,
        borderRadius: 8,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    selectedThumbnail: {
        borderColor: '#007AFF',
        borderWidth: 2,
    },
    thumbnailImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    productInfo: {
        padding: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 8,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    stars: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    rating: {
        fontSize: 14,
        color: '#6B7280',
    },
    reviews: {
        fontSize: 14,
        color: '#6B7280',
    },
    sold: {
        fontSize: 14,
        color: '#6B7280',
    },
    tabContainer: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
        marginHorizontal: 16,
    },
    tab: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        marginRight: 16,
    },
    activeTab: {
        borderBottomWidth: 2,
        borderBottomColor: '#007AFF',
    },
    tabText: {
        fontSize: 16,
        color: '#6B7280',
    },
    activeTabText: {
        color: '#007AFF',
        fontWeight: '600',
    },
    detailsContainer: {
        paddingHorizontal: 16,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    detailLabel: {
        fontSize: 14,
        color: '#6B7280',
        width: 80,
    },
    detailValue: {
        fontSize: 14,
        color: '#111827',
        flex: 1,
    },
    colorOptions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 8,
    },
    colorOption: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#F3F4F6',
    },
    colorText: {
        fontSize: 14,
        color: '#111827',
    },
    sizeContainer: {
        marginTop: 16,
    },
    sizeTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
    },
    sizeOptions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    sizeOption: {
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    sizeText: {
        fontSize: 14,
        color: '#111827',
    },
    priceContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
    },
    priceInfo: {
        gap: 4,
    },
    totalPrice: {
        fontSize: 14,
        color: '#6B7280',
    },
    price: {
        fontSize: 24,
        fontWeight: '600',
        color: '#111827',
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        backgroundColor: '#F3F4F6',
        padding: 8,
        borderRadius: 8,
    },
    quantityButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    quantityButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },
    quantity: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },
    bottomButtons: {
        flexDirection: 'row',
        padding: 16,
        gap: 16,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
    },
    addToCartButton: {
        flex: 1,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
    },
    addToCartText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },
    buyNowButton: {
        flex: 1,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#007AFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buyNowText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
    },
});