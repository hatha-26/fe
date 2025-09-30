import EditUnitPage from "@/modules/unit/edit/page";
import React from "react";

const EditUnit = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return <EditUnitPage id={id} />;
};

export default EditUnit;
