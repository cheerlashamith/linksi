import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types/domain';

export type PermissionAction = 'view' | 'edit' | 'delete' | 'approve' | 'export';
export type ResourceType = 'student_data' | 'company_data' | 'lead' | 'job_posting' | 'match_run' | 'audit_log';

interface PermissionGateProps {
  allowedRoles?: UserRole[];
  action?: PermissionAction;
  resource?: ResourceType;
  departmentScope?: string; // If provided, checks if user is in this department
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * A centralized component for conditionally rendering UI elements
 * based on user role, action permissions, and resource scopes.
 */
export const PermissionGate: React.FC<PermissionGateProps> = ({
  allowedRoles,
  action,
  resource,
  departmentScope,
  fallback = null,
  children
}) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <>{fallback}</>;
  }

  // 1. Role-based check
  if (allowedRoles && !allowedRoles.includes(user.role as UserRole)) {
    return <>{fallback}</>;
  }

  // 2. Department/Scope constraint (Mocked)
  if (departmentScope && user.department) {
    if (user.role !== 'admin' && user.role !== 'executive' && user.department !== departmentScope) {
      return <>{fallback}</>;
    }
  }

  // 3. Action + Resource check (Mocked RBAC matrix)
  if (action && resource) {
    const hasPermission = checkPermission(user.role as UserRole, action, resource);
    if (!hasPermission) {
      return <>{fallback}</>;
    }
  }

  return <>{children}</>;
};

// Mock RBAC logic for Sprint 2
const checkPermission = (role: UserRole, action: PermissionAction, resource: ResourceType): boolean => {
  if (role === 'admin' || role === 'executive') return true;

  if (role === 'tpo') {
    if (action === 'delete') return false; // TPOs generally cannot hard-delete
    return true; // TPOs can view/edit/approve most other things
  }

  if (role === 'company') {
    if (resource === 'job_posting' && (action === 'view' || action === 'edit')) return true;
    if (resource === 'student_data' && action === 'view') return true;
    return false;
  }

  if (role === 'student') {
    if (resource === 'student_data' && action === 'view') return true;
    if (resource === 'job_posting' && action === 'view') return true;
    return false;
  }

  return false;
};
