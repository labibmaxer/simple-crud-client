import React from "react";
import { getUserbyId } from "../../lib/data";

const UserDetailPage = async ({ params }) => {
  const { userid } = await params;
  const user = await getUserbyId(userid);

  return (
    <div>
      <h2>User details: {user?.name}</h2>
    </div>
  );
};

export default UserDetailPage;
 