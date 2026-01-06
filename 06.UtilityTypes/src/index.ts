// Utility Types

type CarType = {
    id?: string | number
    carName: string
    color: string
    model: string
}

//01. Partial<T>
// makes all properties of Type optional.
type PartialCarType = Partial<CarType>

// 02. Required<T>
// makes all properties of Type required.
type RequiredCarType = Required<CarType>

// 03. ReadOnly<T>
// Makes all properties of Type read-only.
type ReadOnlyCarType = Readonly<CarType>

// 04. Pick<Type, Keys>
// Creates a type with only the specified Keys from Type
type PickCarType = Pick<CarType, "id" | "carName" | "color">

// 05. Omit<Type, Keys>
// Creates a type without the specified Keys from Type
type OmitCarType = Omit<CarType, "color">

// 06. Record<Keys, Type>
// Creates an object type with keys from Keys and values of type Type

type ROLES = 'admin' | 'user' | 'guest'

type rolesPermissions = Record<ROLES, boolean>
type employeeRoles = Record<'hr' | 'manager' | 'director', boolean>

let roles: rolesPermissions = {
    admin: true,
    user: false,
    guest: false
}

let employee: employeeRoles = {
    hr: true,
    manager: false,
    director: false
}