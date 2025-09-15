export const formatSearchStatus = (status: string) => {
  switch (status) {
    case 'ACTIVELY_LOOKING':
      return 'Actively Looking';
    case 'OPEN':
      return 'Open to Opportunities';
    case 'NOT_INTERESTED':
      return 'Not Interested';
    case 'INVISIBLE':
      return 'Not Available';
    default:
      return status;
  }
};