import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactInfo {
    name: string;
    email: string;
    message: string;
    phone: string;
}
export interface backendInterface {
    addCourse(courseName: string): Promise<void>;
    deleteCourse(courseName: string): Promise<void>;
    getContacts(): Promise<Array<ContactInfo>>;
    getCourseNames(): Promise<Array<string>>;
    submitContactInfo(contact: ContactInfo): Promise<void>;
}
