import React, { use } from "react";
import { AuthContext } from "../../contexts/AuthContext";

const Profile = () => {
  const { user } = use(AuthContext);
  return (
    <div>
      <h1 className="text-5xl font-bold text-center m-10">
        This is profile page in this project
      </h1>
      <p className="font-bold mt-5 text-center">{user?.email}</p>
    </div>
  );
};

export default Profile;
