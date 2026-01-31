// User Roles
export const ROLES = {
    MAIN_ADMIN: 'main_admin',
    ADMISSION_OFFICER: 'admission_officer',
    FACULTY_STAFF: 'faculty_staff',
    FINANCIAL_OFFICER: 'financial_officer',
    STUDENT: 'student',
};

// Role Display Names
export const ROLE_NAMES = {
    [ROLES.MAIN_ADMIN]: 'Main Administrator',
    [ROLES.ADMISSION_OFFICER]: 'Admission Officer',
    [ROLES.FACULTY_STAFF]: 'Faculty Staff',
    [ROLES.FINANCIAL_OFFICER]: 'Financial Officer',
    [ROLES.STUDENT]: 'Student',
};

// Student Programs
export const PROGRAMS = {
    BTECH: 'btech',
    MTECH: 'mtech',
    BSC: 'bsc',
    MSC: 'msc',
    BBA: 'bba',
    MBA: 'mba',
    PHD: 'phd',
};

// Program Display Names
export const PROGRAM_NAMES = {
    [PROGRAMS.BTECH]: 'B.Tech',
    [PROGRAMS.MTECH]: 'M.Tech',
    [PROGRAMS.BSC]: 'B.Sc',
    [PROGRAMS.MSC]: 'M.Sc',
    [PROGRAMS.BBA]: 'BBA',
    [PROGRAMS.MBA]: 'MBA',
    [PROGRAMS.PHD]: 'Ph.D',
};

// Student Status
export const STUDENT_STATUS = {
    ACTIVE: 'active',
    INACTIVE: 'inactive',
    GRADUATED: 'graduated',
    SUSPENDED: 'suspended',
    WITHDRAWN: 'withdrawn',
};

// Status Display Names
export const STATUS_NAMES = {
    [STUDENT_STATUS.ACTIVE]: 'Active',
    [STUDENT_STATUS.INACTIVE]: 'Inactive',
    [STUDENT_STATUS.GRADUATED]: 'Graduated',
    [STUDENT_STATUS.SUSPENDED]: 'Suspended',
    [STUDENT_STATUS.WITHDRAWN]: 'Withdrawn',
};

// API Base URL
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// App Theme Colors
export const COLORS = {
    primary: '#1976d2',
    secondary: '#dc004e',
    success: '#4caf50',
    error: '#f44336',
    warning: '#ff9800',
    info: '#2196f3',
};

export default {
    ROLES,
    ROLE_NAMES,
    PROGRAMS,
    PROGRAM_NAMES,
    STUDENT_STATUS,
    STATUS_NAMES,
    API_URL,
    COLORS,
};
