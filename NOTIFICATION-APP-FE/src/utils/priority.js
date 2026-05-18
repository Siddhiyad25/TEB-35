const priorityWeights = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export const sortNotifications = (notifications) => {
  return notifications
    .sort((a, b) => {
      // priority sorting
      if (
        priorityWeights[b.Type] !==
        priorityWeights[a.Type]
      ) {
        return (
          priorityWeights[b.Type] -
          priorityWeights[a.Type]
        );
      }

      // latest first
      return (
        new Date(b.Timestamp) -
        new Date(a.Timestamp)
      );
    })
    .slice(0, 10);
};