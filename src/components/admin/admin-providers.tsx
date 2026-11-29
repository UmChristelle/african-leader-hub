"use client";

import { createContext, useContext } from "react";
import { UnsavedChangesProvider } from "@/components/admin/unsaved-changes";
import type { UserRole } from "@/lib/rbac";

const AdminRoleContext = createContext<UserRole>("EDITOR");

export function useIsAdmin() {
  return useContext(AdminRoleContext) === "ADMIN";
}

export function AdminProviders({
  role,
  children,
}: {
  role: UserRole;
  children: React.ReactNode;
}) {
  return (
    <AdminRoleContext.Provider value={role}>
      <UnsavedChangesProvider>{children}</UnsavedChangesProvider>
    </AdminRoleContext.Provider>
  );
}
