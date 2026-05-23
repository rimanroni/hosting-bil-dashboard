export const getStatus = (dueDate: string) => {

  const today = new Date();

  const due = new Date(dueDate);

  const diffTime = due.getTime() - today.getTime();

  const diffDays = Math.ceil(
    diffTime / (1000 * 60 * 60 * 24)
  );

  if (diffDays < 0) {
    return "Overdue";
  }

  if (diffDays <= 3) {
    return "Due Soon";
  }

  return "Active";
};