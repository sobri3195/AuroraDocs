import CryptoJS from 'crypto-js';

const SECRET_KEY = import.meta.env.VITE_ENCRYPTION_KEY || 'aurora-docs-secret-key';

export const encryptData = (data) => {
  try {
    const encrypted = CryptoJS.AES.encrypt(
      JSON.stringify(data),
      SECRET_KEY
    ).toString();
    return encrypted;
  } catch (error) {
    console.error('Encryption error:', error);
    throw error;
  }
};

export const decryptData = (encryptedData) => {
  try {
    const decrypted = CryptoJS.AES.decrypt(encryptedData, SECRET_KEY);
    const decryptedString = decrypted.toString(CryptoJS.enc.Utf8);
    return JSON.parse(decryptedString);
  } catch (error) {
    console.error('Decryption error:', error);
    throw error;
  }
};

export const generateShareLink = (documentId, password = null, expiresAt = null) => {
  const data = {
    id: documentId,
    password,
    expiresAt,
    timestamp: Date.now(),
  };
  const encrypted = encryptData(data);
  return `${window.location.origin}/share/${encodeURIComponent(encrypted)}`;
};
