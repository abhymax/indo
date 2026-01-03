import {
  Alert,
  Keyboard,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, {FC, memo, useCallback, useEffect, useRef, useState} from 'react';
import {colors, fontFamily} from '../styles';
import {useDrawerStatus} from '@react-navigation/drawer';
import {useFocusEffect} from '@react-navigation/native';
import {en} from '../core/en';
import {
  cameraPermission,
  errorToast,
  galleryPermission,
  opacity,
  perfectSize,
  permissionBlockPopup,
  successToast,
  updateStatusBar,
} from '../core/genericUtils';
import BackArrow from '../../assets/images/backArrow.svg';
import DummyProfileIcon from '../../assets/images/dummyProfileIcon.svg';
import FirstName from '../../assets/images/firstName.svg';
import EmailAddressIcon from '../../assets/images/emailAddressIcon.svg';
import EditIcon from '../../assets/images/editIcon.svg';
import ContactNumberIcon from '../../assets/images/contactNumberIcon.svg';
import TitleIcon from '../../assets/images/titleIcon.svg';
import NationalityIcon from '../../assets/images/nationalityIcon.svg';
import CompanyIcon from '../../assets/images/companyIcon.svg';
import DepartmentIcon from '../../assets/images/departmentIcon.svg';
import JobTitleIcon from '../../assets/images/jobTitleIcon.svg';
import SectorInterestedIcon from '../../assets/images/sectorInterestedIcon.svg';
import DesignationIcon from '../../assets/images/designationIcon.svg';
import CustomDropDown from '../components/CustomDropDown';
import CustomeTextInput from '../components/CustomeTextInput';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import CustomAppButton from '../components/CustomAppButton';
import {RequestPermission} from '../core/RequestPermission';
import {CheckPermission} from '../core/CheckPermission';
import GImagePicker from '../core/GImagePicker';
import CustomHeader from '../components/CustomHeader';
import FastImage from 'react-native-fast-image';
import {useSelector} from 'react-redux';
import {RootState, dispatch} from '../redux';
import {Formik} from 'formik';
import {
  exhibitorProfileValidationSchema,
  visitorProfileValidationSchema,
} from '../core/formikValidationSchema';
import {
  businessIndustryDropdownList,
  companyTypeDropdownList,
  countryDropdownList,
  departmentDropdownList,
  nationalityDropdownList,
  titleDropdownList,
} from '../core/staticData';
import {setIsLoading} from '../redux/modules/genericSlice';
import {get} from '../services/requests';
import {constants} from '../core/constants';
import {deleteAccountApi, updateProfileAPI} from '../services/authServices';
import {string} from 'yup';

const Profile: FC = (props: any) => {
  const {navigation} = props;
  const profileData = useSelector(
    (state: RootState) => state.profile.profileData,
  );
  console.log('PROFILE_DATA', profileData);

  const formikRef = useRef<any>(null);
  const [initialValues, setInitialValues] = useState({
    profileUrl: '',
    title: '',
    firstName: '',
    lastName: '',
    designation: '',
    businessPhone: '',
    countryOfResidence: '',
    nationality: '',
    company: '',
    companyType: '',
    businessIndustry: '',
    department: '',
    jobTitle: '',
    email: '',
    // sectorInterested: '',
    sectorID: '',
  });

  const userType = useSelector((state: RootState) => state.profile.userType);

  const [title, setTitle] = useState('');
  const [countryOfResidence, setCountryOfResidence] = useState('');
  const [nationality, setNationality] = useState('');
  const [companyType, setCompanyType] = useState('');
  const [businessIndustry, setBusinessIndustry] = useState('');
  const [sectorInterested, setSectorInterested] = useState<Array<any>>([]);
  const [sectorID, setSectorID] = useState('');
  const [department, setDepartment] = useState('');
  const [image, setImage] = useState<any>('');

  const isDrawer = useDrawerStatus();
  useFocusEffect(
    useCallback(() => {
      if (Platform.OS === 'android') {
        if (isDrawer === 'closed') {
          updateStatusBar(colors.bgcolor, 'dark-content');
        } else {
          updateStatusBar(colors.white, 'dark-content');
        }
      }
    }, [isDrawer]),
  );

  const permissionHandler = useCallback(async (handleChange: any) => {
    const permissionsArray = [cameraPermission, galleryPermission];

    const result = await CheckPermission(permissionsArray);
    switch (result) {
      case 1:
        GImagePicker()
          .then((res: any) => {
            // console.log(res.url, 'reraa======');
            setImage({
              name:
                Platform.OS === 'android'
                  ? res.url.substring(res.url.lastIndexOf('/') + 1)
                  : res.filename,
              type: res.type,
              uri: res.url,
            });
            handleChange('profileUrl')(res?.url, res?.type);
          })
          .catch((error: any) => {
            console.log('ERRROR  :: ', error);
          });
        break;
      case 0:
        const requestResult = await RequestPermission(permissionsArray);
        switch (requestResult) {
          case 1:
            GImagePicker()
              .then((res: any) => {
                // console.log(res, 'reraa======');
                setImage({
                  name:
                    Platform.OS === 'android'
                      ? res.url.substring(res.url.lastIndexOf('/') + 1)
                      : res.filename,
                  type: res.type,
                  uri: res.url,
                });
                // setProfileUrl(res?.url);
                handleChange('profileUrl')(res?.url);
              })
              .catch((error: any) => {
                console.log('ERRROR  :: ', error);
              });
            break;
          case -1:
            permissionBlockPopup('Allow permission to upload');
            break;
        }
        break;
      case -1:
        permissionBlockPopup('Allow permission to upload');
        break;
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (userType === 'exhibitor') {
        SectorAPI();
      }
      handleGetProfileAPI();
    }, []),
  );

  const SectorAPI = () => {
    get(constants.endptExhibitorSectorList)
      .then(async res => {
        if (res?.status === constants.apiSuccess) {
          // console.log('SEC_ID_RES', res);

          const array: any[] = [];
          res.data.map((item: any) =>
            array.push({
              id: item.id,
              label: item.img_title,
              value: item.img_title,
            }),
          );
          setSectorInterested(array);
        } else {
          errorToast(res?.message, '', 'top');
        }
        // dispatch(setIsLoading(false));
      })
      .catch(e => {
        console.log('API ERROR', e);
        dispatch(setIsLoading(false));
      });
  };

  const handleGetProfileAPI = () => {
    dispatch(setIsLoading(true));
    get(
      userType === 'exhibitor'
        ? constants.endPtExhibitorEditProfile
        : constants.endPtVisitorEditProfile,
    )
      .then(async res => {
        // console.log('======> api_res', JSON.stringify(res));
        if (res?.status === constants.apiSuccess) {
          let oldData = res?.data;

          if (userType === 'exhibitor') {
            formikRef?.current?.setValues({
              profileUrl: oldData?.image ? oldData?.image : '',
              title: oldData?.title ? oldData?.title : '',
              firstName: oldData?.first_name ? oldData?.first_name : '',
              lastName: oldData?.last_name ? oldData?.last_name : '',
              designation: oldData?.designation ? oldData?.designation : '',
              businessPhone: oldData?.mobile_no ? oldData?.mobile_no : '',
              countryOfResidence: oldData?.country ? oldData?.country : '',
              company: oldData?.company_name ? oldData?.company_name : '',
              email: oldData?.email ? oldData?.email : '',
              sectorID: oldData?.sector_id ? oldData?.sector_id : '',
            });
            setImage(res.data.image);
            setTitle(res.data.title);
            setCountryOfResidence(res.data.country);
            setSectorID(oldData.sectorNames);
          } else {
            setImage(res.data.image);
            setTitle(res.data.title);
            setCountryOfResidence(res.data.country);
            setNationality(res.data.nationality);
            setCompanyType(res.data.company_type);
            setBusinessIndustry(res.data.company_industry);
            setDepartment(res.data.company_department);
            formikRef?.current?.setValues({
              profileUrl: oldData?.image ? oldData?.image : '',
              title: oldData?.title ? oldData?.title : '',
              firstName: oldData?.first_name ? oldData?.first_name : '',
              lastName: oldData?.last_name ? oldData?.last_name : '',
              designation: oldData?.designation ? oldData?.designation : '',
              businessPhone: oldData?.mobile_no ? oldData?.mobile_no : '',
              countryOfResidence: oldData?.country ? oldData?.country : '',
              company: oldData?.company_name ? oldData?.company_name : '',
              email: oldData?.email ? oldData?.email : '',
              // sectorInterested: oldData?.sectorNames
              //   ? oldData?.sectorNames
              //   : '',

              nationality: oldData?.nationality ? oldData?.nationality : '',
              companyType: oldData?.company_type ? oldData?.company_type : '',
              businessIndustry: oldData?.company_industry
                ? oldData?.company_industry
                : '',
              department: oldData?.company_department
                ? oldData?.company_department
                : '',
              jobTitle: oldData?.job_title ? oldData?.job_title : '',
            });
          }
        } else {
          errorToast(res?.message, '', 'top');
        }
        dispatch(setIsLoading(false));
      })
      .catch(e => {
        console.log('API ERROR', e);
        dispatch(setIsLoading(false));
      });
  };

  const updateProfileHandler = useCallback(
    async (args: any) => {
      console.log('ONPRESS_ARGS', args);
      const [ids] = sectorInterested
        .filter(item => item.label === args.sectorID)
        .map(item => item.id);
      if (userType === 'exhibitor') {
        updateProfileAPI({
          ...args,
          profileUrl: typeof image === 'object' ? image : '',
          sectorId: ids,
        });
      } else {
        updateProfileAPI({
          ...args,
          profileUrl: typeof image === 'object' ? image : '',
        });
      }
    },
    [image, sectorInterested],
  );

  const formikErrorToast = (message: string, style?: TextStyle) => {
    return <Text style={[styles.errorText, style]}>{message}</Text>;
  };

  const showConfirmationAlert = () => {
    Alert.alert('Confirmation', 'Are you sure you want to delete?', [
      {
        text: 'No',
        onPress: () => console.log('No Pressed Cancel'),
        style: 'cancel',
      },
      {
        text: 'Yes',
        onPress: () => deleteAccountHandler(),
      },
    ]);
  };
  const deleteAccountHandler = useCallback(async () => {
    const payload = {
      type: userType,
    };
    deleteAccountApi(payload);
  }, []);

  return (
    <View style={styles.container}>
      <SafeAreaView />
      <CustomHeader
        backIcon={<BackArrow />}
        name={en.editProfile}
        onPress={() => {
          navigation.goBack();
        }}
      />
      <Formik
        innerRef={formikRef}
        initialValues={initialValues}
        validationSchema={
          userType === 'exhibitor'
            ? exhibitorProfileValidationSchema
            : visitorProfileValidationSchema
        }
        onSubmit={updateProfileHandler}>
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          setFieldValue,
        }) => (
          <ScrollView showsVerticalScrollIndicator={false}>
            <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
              <View>
                <View style={styles.vwProfile}>
                  {values.profileUrl ? (
                    <FastImage
                      style={styles.imgProfile}
                      source={{
                        uri: image.uri ? image.uri : image,
                      }}
                    />
                  ) : (
                    <DummyProfileIcon
                      height={perfectSize(100)}
                      width={perfectSize(100)}
                    />
                  )}
                  <TouchableOpacity
                    style={styles.btnEditProfile}
                    activeOpacity={opacity}
                    onPress={async () => {
                      await permissionHandler(handleChange);
                    }}>
                    <EditIcon
                      height={perfectSize(18)}
                      width={perfectSize(18)}
                    />
                  </TouchableOpacity>
                </View>
                {touched.profileUrl &&
                  errors.profileUrl &&
                  formikErrorToast(errors.profileUrl, {textAlign: 'center'})}
                <Text style={styles.lblFirstName}>
                  {profileData.first_name}
                </Text>
                <Text style={styles.lblEmail}>{profileData.email}</Text>
              </View>
            </TouchableWithoutFeedback>
            <KeyboardAwareScrollView
              showsHorizontalScrollIndicator={false}
              showsVerticalScrollIndicator={false}
              nestedScrollEnabled={true}
              extraScrollHeight={0}
              keyboardShouldPersistTaps="handled"
              enableOnAndroid={false}>
              <View
                style={{
                  marginHorizontal: perfectSize(20),
                  marginTop: perfectSize(30),
                }}>
                <CustomDropDown
                  leftIcon={<TitleIcon />}
                  placeholder={en.title}
                  defaultValue={values.title}
                  value={title}
                  setValue={setTitle}
                  data={titleDropdownList}
                  onChangeValue={(value: any) => {
                    handleChange('title')(value);
                  }}
                  onSelectItem={value => {
                    setTitle(value.value);
                  }}
                  listMode="SCROLLVIEW"
                  style={{
                    borderColor: colors.borderColor,
                  }}
                  searchable={true}
                />
              </View>
              {touched.title && errors.title && formikErrorToast(errors.title)}

              <CustomeTextInput
                viewStyles={{marginTop: perfectSize(18)}}
                Icon={FirstName}
                placeholder={en.firstName}
                value={values.firstName}
                blurOnSubmit={true}
                onChangeText={handleChange('firstName')}
                onBlur={handleBlur('firstName')}
                // onSubmitEditing={Keyboard.dismiss}
              />
              {touched.firstName &&
                errors.firstName &&
                formikErrorToast(errors.firstName)}

              <CustomeTextInput
                viewStyles={{marginTop: perfectSize(18)}}
                Icon={FirstName}
                placeholder={en.lastName}
                value={values.lastName}
                blurOnSubmit={true}
                onChangeText={handleChange('lastName')}
                onBlur={handleBlur('lastName')}
                // onSubmitEditing={Keyboard.dismiss}
              />
              {touched.lastName &&
                errors.lastName &&
                formikErrorToast(errors.lastName)}
              {userType === 'exhibitor' && (
                <>
                  <CustomeTextInput
                    viewStyles={{marginTop: perfectSize(18)}}
                    Icon={DesignationIcon}
                    placeholder={en.designation}
                    value={values.designation}
                    blurOnSubmit={true}
                    onChangeText={handleChange('designation')}
                    onBlur={handleBlur('designation')}
                    // onSubmitEditing={Keyboard.dismiss}
                  />
                  {touched.designation &&
                    errors.designation &&
                    formikErrorToast(errors.designation)}
                </>
              )}
              <CustomeTextInput
                viewStyles={{marginTop: perfectSize(18)}}
                Icon={ContactNumberIcon}
                placeholder={en.enterBusinessPhone}
                keyboardType="number-pad"
                value={values.businessPhone}
                blurOnSubmit={true}
                onChangeText={handleChange('businessPhone')}
                onBlur={handleBlur('businessPhone')}
                // onSubmitEditing={Keyboard.dismiss}
              />
              {touched.businessPhone &&
                errors.businessPhone &&
                formikErrorToast(errors.businessPhone)}

              <View
                style={{
                  marginHorizontal: perfectSize(20),
                  marginTop: perfectSize(18),
                }}>
                <CustomDropDown
                  leftIcon={
                    <NationalityIcon
                      height={perfectSize(24)}
                      width={perfectSize(24)}
                    />
                  }
                  placeholder={en.countryOfResidence}
                  defaultValue={countryOfResidence}
                  value={countryOfResidence}
                  setValue={setCountryOfResidence}
                  data={countryDropdownList}
                  onChangeValue={(value: any) => {
                    handleChange('countryOfResidence')(value);
                  }}
                  onSelectItem={value => {
                    setCountryOfResidence(value.value);
                  }}
                  listMode="SCROLLVIEW"
                  style={{
                    borderColor: colors.borderColor,
                  }}
                  searchable={true}
                />
              </View>
              {touched.countryOfResidence &&
                errors.countryOfResidence &&
                formikErrorToast(errors.countryOfResidence)}

              {userType !== 'exhibitor' && (
                <>
                  <View
                    style={{
                      marginHorizontal: perfectSize(20),
                      marginTop: perfectSize(18),
                    }}>
                    <CustomDropDown
                      leftIcon={
                        <NationalityIcon
                          height={perfectSize(24)}
                          width={perfectSize(24)}
                        />
                      }
                      placeholder={en.nationality}
                      defaultValue={nationality}
                      value={nationality}
                      setValue={setNationality}
                      data={nationalityDropdownList}
                      onChangeValue={(value: any) => {
                        handleChange('nationality')(value);
                      }}
                      onSelectItem={value => {
                        setNationality(value.value);
                      }}
                      listMode="SCROLLVIEW"
                      style={{
                        borderColor: colors.borderColor,
                      }}
                      searchable={true}
                    />
                  </View>
                  {touched.nationality &&
                    errors.nationality &&
                    formikErrorToast(errors.nationality)}
                </>
              )}

              <CustomeTextInput
                viewStyles={{marginTop: perfectSize(18)}}
                Icon={CompanyIcon}
                placeholder={en.company}
                value={values.company}
                blurOnSubmit={true}
                onChangeText={handleChange('company')}
                onBlur={handleBlur('company')}
                // onSubmitEditing={Keyboard.dismiss}
              />
              {touched.company &&
                errors.company &&
                formikErrorToast(errors.company)}

              {userType !== 'exhibitor' && (
                <>
                  <View
                    style={{
                      marginHorizontal: perfectSize(20),
                      marginTop: perfectSize(18),
                    }}>
                    <CustomDropDown
                      leftIcon={
                        <CompanyIcon
                          height={perfectSize(24)}
                          width={perfectSize(24)}
                        />
                      }
                      placeholder={en.companyType}
                      defaultValue={companyType}
                      value={companyType}
                      setValue={setCompanyType}
                      data={companyTypeDropdownList}
                      onChangeValue={(value: any) => {
                        handleChange('companyType')(value);
                      }}
                      onSelectItem={value => {
                        setCompanyType(value.value);
                      }}
                      listMode="SCROLLVIEW"
                      style={{
                        borderColor: colors.borderColor,
                      }}
                      searchable={true}
                    />
                  </View>
                  {touched.companyType &&
                    errors.companyType &&
                    formikErrorToast(errors.companyType)}
                </>
              )}

              {userType !== 'exhibitor' && (
                <>
                  <View
                    style={{
                      marginHorizontal: perfectSize(20),
                      marginTop: perfectSize(18),
                    }}>
                    <CustomDropDown
                      leftIcon={
                        <CompanyIcon
                          height={perfectSize(24)}
                          width={perfectSize(24)}
                        />
                      }
                      placeholder={en.myCompanysLineOfBusinessIndustry}
                      defaultValue={businessIndustry}
                      value={businessIndustry}
                      setValue={setBusinessIndustry}
                      data={businessIndustryDropdownList}
                      onChangeValue={(value: any) => {
                        handleChange('businessIndustry')(value);
                      }}
                      onSelectItem={value => {
                        setBusinessIndustry(value.value);
                      }}
                      listMode="SCROLLVIEW"
                      style={{
                        borderColor: colors.borderColor,
                      }}
                      searchable={true}
                    />
                  </View>
                  {touched.businessIndustry &&
                    errors.businessIndustry &&
                    formikErrorToast(errors.businessIndustry)}
                </>
              )}

              {userType !== 'exhibitor' && (
                <>
                  <View
                    style={{
                      marginHorizontal: perfectSize(20),
                      marginTop: perfectSize(18),
                    }}>
                    <CustomDropDown
                      leftIcon={
                        <DepartmentIcon
                          height={perfectSize(24)}
                          width={perfectSize(24)}
                        />
                      }
                      placeholder={
                        en.whatDepartmentWithinYourCompanyDoYouWorkIn
                      }
                      defaultValue={department}
                      value={department}
                      setValue={setDepartment}
                      data={departmentDropdownList}
                      onChangeValue={(value: any) => {
                        handleChange('department')(value);
                      }}
                      onSelectItem={value => {
                        setDepartment(value.value);
                      }}
                      listMode="SCROLLVIEW"
                      style={{
                        borderColor: colors.borderColor,
                      }}
                      searchable={true}
                    />
                  </View>
                  {touched.department &&
                    errors.department &&
                    formikErrorToast(errors.department)}
                </>
              )}

              {userType !== 'exhibitor' && (
                <>
                  <CustomeTextInput
                    viewStyles={{marginTop: perfectSize(18)}}
                    Icon={JobTitleIcon}
                    placeholder={en.jobTitle}
                    value={values.jobTitle}
                    blurOnSubmit={true}
                    onChangeText={handleChange('jobTitle')}
                    onBlur={handleBlur('jobTitle')}
                    // onSubmitEditing={Keyboard.dismiss}
                  />
                  {touched.jobTitle &&
                    errors.jobTitle &&
                    formikErrorToast(errors.jobTitle)}
                </>
              )}
              <CustomeTextInput
                viewStyles={{marginTop: perfectSize(18)}}
                Icon={EmailAddressIcon}
                placeholder={en.emailAddress}
                value={values.email}
                blurOnSubmit={true}
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                keyboardType="email-address"
                // onSubmitEditing={Keyboard.dismiss}
                editable={false}
              />
              {touched.email && errors.email && formikErrorToast(errors.email)}

              {userType === 'exhibitor' && (
                <>
                  <View
                    style={{
                      marginHorizontal: perfectSize(20),
                      marginTop: perfectSize(18),
                    }}>
                    <CustomDropDown
                      leftIcon={
                        <SectorInterestedIcon
                          height={perfectSize(24)}
                          width={perfectSize(24)}
                        />
                      }
                      placeholder={en.sectorInterested}
                      defaultValue={sectorID}
                      value={sectorID}
                      setValue={setSectorID}
                      data={sectorInterested}
                      onChangeValue={(value: any) => {
                        handleChange('sectorID')(value);
                        // setId(value);
                        // console.log('wefweuf', id);

                        // console.log('VALUE', value);
                      }}
                      // onChangeText={handleChange('jobTitle')}

                      onSelectItem={value => {
                        // console.log('value');

                        setSectorID(value.label);
                      }}
                      listMode="SCROLLVIEW"
                      style={{
                        borderColor: colors.borderColor,
                      }}
                      searchable={true}
                    />
                  </View>
                  {touched.sectorID &&
                    errors.sectorID &&
                    formikErrorToast(errors.sectorID)}
                </>
              )}

              <CustomAppButton
                onPress={handleSubmit}
                viewstyle={{
                  marginTop: perfectSize(40),
                }}
                textValue={en.updateProfile}
              />

              <TouchableOpacity
                style={styles.btnDeleteAccount}
                onPress={() => {
                  showConfirmationAlert();
                }}
                activeOpacity={opacity}>
                <Text style={styles.lblDeleteAccount}>{en.deleteAccount}</Text>
              </TouchableOpacity>
            </KeyboardAwareScrollView>
          </ScrollView>
        )}
      </Formik>
    </View>
  );
};

export default memo(Profile);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgcolor,
  },
  vwProfile: {
    alignSelf: 'center',
    alignItems: 'flex-end',
    marginTop: perfectSize(31),
  },
  imgProfile: {
    height: perfectSize(100),
    width: perfectSize(100),
    borderRadius: perfectSize(10),
    resizeMode: 'cover',
  },
  lblEditProfile: {
    color: colors.black2,
    fontFamily: fontFamily.OswaldRegular,
    fontSize: perfectSize(20),
    lineHeight: perfectSize(24),
  },
  btnEditProfile: {
    height: perfectSize(34),
    width: perfectSize(34),
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: perfectSize(34),
    shadowOffset: {
      height: perfectSize(2),
      width: perfectSize(3),
    },
    shadowOpacity: 0.25,
    shadowColor: colors.shadow,
    shadowRadius: perfectSize(4),
    elevation: 4,
    marginTop: perfectSize(-24),
    marginRight: perfectSize(-18),
    zIndex: 1,
  },
  lblFirstName: {
    color: colors.black2,
    fontSize: perfectSize(20),
    lineHeight: perfectSize(28),
    fontFamily: fontFamily.OswaldRegular,
    textAlign: 'center',
    marginHorizontal: perfectSize(20),
    marginTop: perfectSize(20),
  },
  lblEmail: {
    color: colors.black2,
    fontSize: perfectSize(12),
    lineHeight: perfectSize(19),
    fontFamily: fontFamily.interRegular,
    textAlign: 'center',
    marginHorizontal: perfectSize(20),
    marginTop: perfectSize(7),
    marginBottom: perfectSize(7),
  },
  vwDropdown: {
    marginHorizontal: perfectSize(20),
  },

  lblDeleteAccount: {
    color: colors.red,
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(14),
    lineHeight: perfectSize(20),
  },
  btnDeleteAccount: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: perfectSize(20),
    marginBottom: perfectSize(16),
  },
  errorText: {
    color: 'red',
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(12),
    lineHeight: perfectSize(20),
    marginVertical: perfectSize(5),
    marginHorizontal: perfectSize(20),
  },
});
