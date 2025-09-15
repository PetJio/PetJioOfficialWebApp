// Component Props Types and Interfaces

import { ReactNode, MouseEventHandler, ChangeEventHandler } from 'react';

// Common Props
export interface BaseProps {
    className?: string;
    children?: ReactNode;
    id?: string;
    'data-testid'?: string;
}

export interface ClickableProps extends BaseProps {
    onClick?: MouseEventHandler<HTMLElement>;
    disabled?: boolean;
}

// Button Component Props
export interface ButtonProps extends ClickableProps {
    variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'outline' | 'ghost' | 'link';
    size?: 'small' | 'medium' | 'large' | 'xlarge';
    type?: 'button' | 'submit' | 'reset';
    loading?: boolean;
    icon?: ReactNode;
    iconPosition?: 'left' | 'right';
    fullWidth?: boolean;
    href?: string;
    target?: '_blank' | '_self' | '_parent' | '_top';
}

// Modal Component Props
export interface ModalProps extends BaseProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl';
    footer?: ReactNode;
    hideCloseButton?: boolean;
    overlay?: boolean;
    loading?: boolean;
}

// Form Component Props
export interface FormFieldProps extends BaseProps {
    label?: string;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    error?: string;
    helperText?: string;
    name?: string;
}

export interface InputProps extends FormFieldProps {
    type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
    value?: string;
    defaultValue?: string;
    onChange?: ChangeEventHandler<HTMLInputElement>;
    onBlur?: ChangeEventHandler<HTMLInputElement>;
    onFocus?: ChangeEventHandler<HTMLInputElement>;
    maxLength?: number;
    minLength?: number;
    pattern?: string;
    autoComplete?: string;
    autoFocus?: boolean;
}

export interface TextareaProps extends FormFieldProps {
    value?: string;
    defaultValue?: string;
    onChange?: ChangeEventHandler<HTMLTextAreaElement>;
    onBlur?: ChangeEventHandler<HTMLTextAreaElement>;
    onFocus?: ChangeEventHandler<HTMLTextAreaElement>;
    rows?: number;
    cols?: number;
    maxLength?: number;
    resize?: 'none' | 'both' | 'horizontal' | 'vertical';
}

export interface SelectOption {
    value: string | number;
    label: string;
    disabled?: boolean;
}

export interface SelectProps extends FormFieldProps {
    value?: string | number;
    defaultValue?: string | number;
    onChange?: ChangeEventHandler<HTMLSelectElement>;
    onBlur?: ChangeEventHandler<HTMLSelectElement>;
    options: SelectOption[];
    multiple?: boolean;
}

export interface CheckboxProps extends FormFieldProps {
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: ChangeEventHandler<HTMLInputElement>;
    value?: string;
}

export interface RadioProps extends FormFieldProps {
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: ChangeEventHandler<HTMLInputElement>;
    value?: string;
    name: string;
}

// Navigation Component Props
export interface NavigationProps extends BaseProps {
    isOpen?: boolean;
    onClose?: () => void;
    onItemClick?: (item: NavigationItem) => void;
    variant?: 'horizontal' | 'vertical' | 'mobile';
}

export interface NavigationItem {
    path: string;
    label: string;
    icon?: ReactNode;
    active?: boolean;
    disabled?: boolean;
    children?: NavigationItem[];
}

// Loading Component Props
export interface LoadingSpinnerProps extends BaseProps {
    size?: 'small' | 'medium' | 'large' | 'xlarge';
    color?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'white';
    overlay?: boolean;
    text?: string;
}

// Card Component Props
export interface CardProps extends BaseProps {
    title?: string;
    subtitle?: string;
    image?: string;
    imageAlt?: string;
    footer?: ReactNode;
    hoverable?: boolean;
    bordered?: boolean;
    shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

// Avatar Component Props
export interface AvatarProps extends BaseProps {
    src?: string;
    alt?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    shape?: 'circle' | 'square' | 'rounded';
    fallback?: string;
    online?: boolean;
    status?: 'online' | 'offline' | 'busy' | 'away';
}

// Badge Component Props
export interface BadgeProps extends BaseProps {
    variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
    size?: 'sm' | 'md' | 'lg';
    pill?: boolean;
    dot?: boolean;
    count?: number;
    maxCount?: number;
}

// Dropdown Component Props
export interface DropdownProps extends BaseProps {
    trigger: ReactNode;
    placement?: 'top' | 'bottom' | 'left' | 'right' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';
    offset?: number;
    arrow?: boolean;
    interactive?: boolean;
    disabled?: boolean;
}

export interface DropdownItemProps extends ClickableProps {
    icon?: ReactNode;
    divider?: boolean;
    danger?: boolean;
}

// Table Component Props
export interface TableColumn<T = any> {
    key: string;
    title: string;
    dataIndex?: keyof T;
    render?: (value: any, record: T, index: number) => ReactNode;
    width?: string | number;
    align?: 'left' | 'center' | 'right';
    sortable?: boolean;
    filterable?: boolean;
    fixed?: 'left' | 'right';
}

export interface TableProps<T = any> extends BaseProps {
    columns: TableColumn<T>[];
    data: T[];
    loading?: boolean;
    pagination?: {
        current: number;
        pageSize: number;
        total: number;
        onChange: (page: number, pageSize: number) => void;
    };
    rowKey?: string | ((record: T) => string);
    onRow?: (record: T, index: number) => Record<string, any>;
    scroll?: {
        x?: number | string;
        y?: number | string;
    };
    sticky?: boolean;
}

// Toast/Notification Props
export interface ToastProps {
    type: 'success' | 'error' | 'warning' | 'info';
    title?: string;
    message: string;
    duration?: number;
    closable?: boolean;
    onClose?: () => void;
    actions?: Array<{
        label: string;
        onClick: () => void;
    }>;
}

// Pagination Props
export interface PaginationProps extends BaseProps {
    current: number;
    total: number;
    pageSize: number;
    showSizeChanger?: boolean;
    showQuickJumper?: boolean;
    showTotal?: (total: number, range: [number, number]) => string;
    onChange: (page: number, pageSize: number) => void;
    disabled?: boolean;
}

// Image Props
export interface ImageProps extends BaseProps {
    src: string;
    alt?: string;
    width?: number | string;
    height?: number | string;
    objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
    loading?: 'lazy' | 'eager';
    fallback?: string;
    preview?: boolean;
    placeholder?: ReactNode;
}

// Video Props
export interface VideoModalProps extends ModalProps {
    videoPath: string;
    autoplay?: boolean;
    controls?: boolean;
    loop?: boolean;
    muted?: boolean;
}

// Service Registration Props
export interface ServiceRegistrationProps extends ModalProps {
    onSelectRegistrationType: (type: 'user' | 'service_provider' | 'pet_warrior') => void;
    onSelectServiceType: (serviceType: string) => void;
}

// Location Selector Props
export interface LocationSelectorProps extends FormFieldProps {
    value?: {
        lat: number;
        lng: number;
        address: string;
        city: string;
        state: string;
        pinCode: string;
    };
    onChange?: (location: any) => void;
    defaultLocation?: {
        lat: number;
        lng: number;
    };
    radius?: number;
    showCurrentLocation?: boolean;
}

// User Menu Props
export interface UserMenuProps extends BaseProps {
    user?: any;
    onClose?: () => void;
    onLogin?: () => void;
    onSignup?: () => void;
    onLogout?: () => void;
}

// Filter Props
export interface FilterProps<T = any> extends BaseProps {
    filters: T;
    onChange: (filters: T) => void;
    onReset: () => void;
    loading?: boolean;
}

// Search Props
export interface SearchProps extends BaseProps {
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    loading?: boolean;
    onSearch?: (value: string) => void;
    debounceMs?: number;
}

export type ComponentVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ComponentStatus = 'idle' | 'loading' | 'success' | 'error';