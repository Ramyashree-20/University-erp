import { format, parseISO } from 'date-fns';

/**
 * Format date to readable string
 * @param {string|Date} date - Date to format
 * @param {string} formatString - Format pattern (default: 'MMM dd, yyyy')
 * @returns {string} Formatted date string
 */
export const formatDate = (date, formatString = 'MMM dd, yyyy') => {
    if (!date) return '';

    try {
        const dateObj = typeof date === 'string' ? parseISO(date) : date;
        return format(dateObj, formatString);
    } catch (error) {
        console.error('Error formatting date:', error);
        return '';
    }
};

/**
 * Format datetime to readable string
 * @param {string|Date} datetime - Datetime to format
 * @returns {string} Formatted datetime string
 */
export const formatDateTime = (datetime) => {
    return formatDate(datetime, 'MMM dd, yyyy HH:mm');
};

/**
 * Capitalize first letter of string
 * @param {string} str - String to capitalize
 * @returns {string} Capitalized string
 */
export const capitalize = (str) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Get user initials from full name
 * @param {string} fullName - User's full name
 * @returns {string} User initials
 */
export const getInitials = (fullName) => {
    if (!fullName) return '';

    const names = fullName.trim().split(' ');
    if (names.length === 1) {
        return names[0].charAt(0).toUpperCase();
    }

    return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase();
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid email
 */
export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Get status color
 * @param {string} status - Status value
 * @returns {string} MUI color
 */
export const getStatusColor = (status) => {
    const statusColors = {
        active: 'success',
        approved: 'success',
        pending: 'warning',
        inactive: 'default',
        rejected: 'error',
        suspended: 'error',
        graduated: 'info',
    };

    return statusColors[status?.toLowerCase()] || 'default';
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export const truncate = (text, maxLength = 50) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
};

/**
 * Handle API error and return user-friendly message
 * @param {object} error - Error object
 * @returns {string} Error message
 */
export const getErrorMessage = (error) => {
    if (error.response) {
        // Server responded with error
        const { data } = error.response;

        if (typeof data === 'string') {
            return data;
        }

        if (data.detail) {
            return data.detail;
        }

        if (data.message) {
            return data.message;
        }

        // Handle validation errors
        if (typeof data === 'object') {
            const firstKey = Object.keys(data)[0];
            if (firstKey && Array.isArray(data[firstKey])) {
                return data[firstKey][0];
            }
        }

        return 'An error occurred';
    } else if (error.request) {
        // Request made but no response
        return 'No response from server. Please check your connection.';
    } else {
        // Error in request setup
        return error.message || 'An error occurred';
    }
};

export default {
    formatDate,
    formatDateTime,
    capitalize,
    getInitials,
    isValidEmail,
    getStatusColor,
    truncate,
    getErrorMessage,
};
