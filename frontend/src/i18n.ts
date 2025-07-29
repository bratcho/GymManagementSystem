import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      'Login': 'Login',
      'Email': 'Email',
      'Password': 'Password',
      'Dashboard': 'Dashboard',
      'Members': 'Members',
      'Logout': 'Logout',
      'Add Member': 'Add Member',
      'Payment History': 'Payment History',
      'Add Payment': 'Add Payment',
      'Name': 'Name',
      'Mobile': 'Mobile',
      'Address': 'Address',
      'Membership': 'Membership',
      'Save': 'Save',
      'Delete': 'Delete',
      'Edit': 'Edit',
      'Search By Name or Mobile No': 'Search By Name or Mobile No',
      'Total Members': 'Total Members',
      'No payments found.': 'No payments found.'
    }
  },
  fr: {
    translation: {
      'Login': 'Connexion',
      'Email': 'E-mail',
      'Password': 'Mot de passe',
      'Dashboard': 'Tableau de bord',
      'Members': 'Membres',
      'Logout': 'Déconnexion',
      'Add Member': 'Ajouter un membre',
      'Payment History': 'Historique des paiements',
      'Add Payment': 'Ajouter un paiement',
      'Name': 'Nom',
      'Mobile': 'Téléphone',
      'Address': 'Adresse',
      'Membership': 'Adhésion',
      'Save': 'Enregistrer',
      'Delete': 'Supprimer',
      'Edit': 'Modifier',
      'Search By Name or Mobile No': 'Rechercher par nom ou téléphone',
      'Total Members': 'Nombre total de membres',
      'No payments found.': 'Aucun paiement trouvé.'
    }
  },
  ar: {
    translation: {
      'Login': 'تسجيل الدخول',
      'Email': 'البريد الإلكتروني',
      'Password': 'كلمة المرور',
      'Dashboard': 'لوحة التحكم',
      'Members': 'الأعضاء',
      'Logout': 'تسجيل الخروج',
      'Add Member': 'إضافة عضو',
      'Payment History': 'سجل الدفعات',
      'Add Payment': 'إضافة دفعة',
      'Name': 'الاسم',
      'Mobile': 'الهاتف',
      'Address': 'العنوان',
      'Membership': 'العضوية',
      'Save': 'حفظ',
      'Delete': 'حذف',
      'Edit': 'تعديل',
      'Search By Name or Mobile No': 'ابحث بالاسم أو الهاتف',
      'Total Members': 'إجمالي الأعضاء',
      'No payments found.': 'لا توجد دفعات.'
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n; 