import {object, string, ref, number, boolean} from 'yup';

export const loginValidationSchema = object({
  email: string()
    .trim()
    .required('Email address is required.')
    .email('Please enter valid email address.')
    .matches(
      /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
      'Please enter valid email address.',
    ),
  password: string()
    .trim()
    .required('Password is required.')
    .min(8, 'Password must be at least 8 characters.')
    .max(20, 'Password must be at most 20 characters.'),
});

export const signUpValidationSchema = object({
  firstName: string()
    // .trim()
    .required('First name is required.')
    .matches(
      /^[A-Za-z]+$/,
      'First name should only contain letters A-Z and a-z',
    ),
  lastName: string()
    // .trim()
    .required('Last name is required.')
    .matches(
      /^[A-Za-z]+$/,
      ' Last name should only contain letters A-Z and a-z',
    ),

  email: string()
    // .trim()
    .required('Email address is required.')
    .email('Please enter valid email address.')
    .matches(
      /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
      'Please enter valid email address.',
    ),
  password: string()
    // .trim()
    .required('Password is required.')
    .matches(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*])(?=.*[0-9]).{4,}$/,
      'Password must contain at least 1 capital letter, 1 small letter, 1 special character, and 1 digit.',
    )
    .min(8, 'Password must be at least 8 characters.')
    .max(20, 'Password must be at most 20 characters.'),
  confirmPassword: string()
    // .trim()
    .required('Confirm password is required.')
    .oneOf(
      [ref('password')],
      'Password and Confirm Password field must be same',
    )
    .matches(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*])(?=.*[0-9]).{4,}$/,
      'Password must contain at least 1 capital letter, 1 small letter, 1 special character, and 1 digit.',
    )
    .min(8, 'Password must be at least 8 characters.')
    .max(20, 'Password must be at most 20 characters.'),
  contact: string()
    // .trim()
    .required('Contact number is required.')
    .matches(/^\d{10}$/, 'Contact number must be 10 digits.'),
  // tnC: boolean().oneOf([true], 'You must accept the terms & conditions'),
});

export const forgotPasswordValidationSchema = object({
  email: string()
    .trim()
    .required('Email address is required.')
    .email('Please enter valid email address.')
    .matches(
      /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
      'Please enter valid email address.',
    ),
});

// export const updateNameValidationSchema = object({
//   name: string()
//     .trim()
//     .required('Name is required.')
//     .matches(/^[A-Za-z\s]+$/, 'Name should only contain letters A-Z and a-z'),
// });

export const changePasswordValidationSchema = object({
  old_password: string()
    .trim()
    .required('Password is required.')
    .min(8, 'Password must be at least 8 characters.')
    .max(10, 'Password must be at most 10 characters.')
    .notOneOf(
      [ref('new_password')],
      'Current password and new password must not be same',
    ),
  new_password: string()
    .trim()
    .required('Password is required.')
    .matches(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*])(?=.*[0-9]).{4,}$/,
      'Password must contain at least 1 capital letter, 1 small letter, 1 special character, and 1 digit..',
    )
    .min(8, 'Password must be at least 8 characters.')
    .max(20, 'Password must be at most 20 characters.')
    .notOneOf(
      [ref('current_password')],
      'Current password and new password must not be same',
    ),
  c_password: string()
    .trim()
    .required('New password and Confirm Password field must be same')

    .matches(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*])(?=.*[0-9]).{4,}$/,
      'Password must contain at least 1 capital letter, 1 small letter, 1 special character, and 1 digit..',
    )
    .oneOf(
      [ref('new_password')],
      'Password and Confirm Password field must be same',
    )
    .min(8, 'Password must be at least 8 characters.')
    .max(20, 'Password must be at most 20 characters.'),
});

export const otpValidationSchema = object().shape({
  otp1: string()
    .matches(/^\d{1}$/, 'Please enter a valid OTP')
    .required('Please enter OTP'),
  otp2: string()
    .matches(/^\d{1}$/, 'Please enter a valid OTP')
    .required('Please enter OTP'),
  otp3: string()
    .matches(/^\d{1}$/, 'Please enter a valid OTP')
    .required('Please enter OTP'),
  otp4: string()
    .matches(/^\d{1}$/, 'Please enter a valid OTP')
    .required('Please enter OTP'),
});

export const visitorProfileValidationSchema = object({
  // profileUrl: string().required('Profile is required.'),

  title: string().required('Title is required.'),

  firstName: string()
    // .trim()
    .required('First name is required.')
    .matches(
      /^[A-Za-z]+$/,
      'First name should only contain letters A-Z and a-z',
    ),
  lastName: string()
    // .trim()
    .required('Last name is required.')
    .matches(
      /^[A-Za-z]+$/,
      ' Last name should only contain letters A-Z and a-z',
    ),
  businessPhone: string()
    // .trim()
    .required('Business phone number is required.')
    .matches(/^\d{10}$/, 'Contact number must be 10 digits.'),
  countryOfResidence: string().required('Country of residence is required.'),
  nationality: string().required('Nationality  is required.'),
  company: string().required('Company is required.'),
  companyType: string().required('Company type  is required.'),
  businessIndustry: string().required('Business/industry  is required.'),
  department: string().required('Company department  is required.'),
  jobTitle: string().required('JobTitle  is required.'),

  email: string()
    // .trim()
    .required('Email address is required.')
    .email('Please enter valid email address.')
    .matches(
      /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
      'Please enter valid email address.',
    ),
});

export const exhibitorProfileValidationSchema = object({
  // profileUrl: string().required('Profile is required.'),
  title: string().required('Title is required.'),
  firstName: string()
    .trim()
    .required('First name is required.')
    .matches(
      /^[A-Za-z]+$/,
      'First name should only contain letters A-Z and a-z',
    ),
  lastName: string()
    .trim()
    .required('Last name is required.')
    .matches(
      /^[A-Za-z]+$/,
      ' Last name should only contain letters A-Z and a-z',
    ),
  designation: string().required('Designation is required.'),
  businessPhone: string()
    // .trim()
    .required('Business phone number is required.')
    .matches(/^\d{10}$/, 'Contact number must be 10 digits.'),
  countryOfResidence: string().required('Country of residence is required.'),
  company: string().required('Company is required.'),
  email: string()
    // .trim()
    .required('Email address is required.')
    .email('Please enter valid email address.')
    .matches(
      /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
      'Please enter valid email address.',
    ),
  // sectorInterested: string().required('Sector interested is required.'),
  sectorID: string().required('Sector interested is required.'),
});
