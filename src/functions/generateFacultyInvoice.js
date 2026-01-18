import { base44 } from '@/api/base44Client';

export const generateFacultyInvoice = async ({ faculty, invoice, sessions, expenses }) => {
  const response = await base44.functions.invoke('generateFacultyInvoice', {
    faculty,
    invoice,
    sessions,
    expenses,
  });

  if (response?.data?.error) {
    throw new Error(response.data.error);
  }

  return response?.data;
};
