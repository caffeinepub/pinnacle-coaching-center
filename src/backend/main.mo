import List "mo:core/List";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";

actor {
  type ContactInfo = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
  };

  module ContactInfo {
    public func compare(contact1 : ContactInfo, contact2 : ContactInfo) : Order.Order {
      switch (Text.compare(contact1.name, contact2.name)) {
        case (#equal) { Text.compare(contact1.email, contact2.email) };
	      case (order) { order };
      };
    };
  };

  let courses = List.empty<Text>();
  let contacts = List.empty<ContactInfo>();

  public shared ({ caller }) func addCourse(courseName : Text) : async () {
    courses.add(courseName);
  };

  public shared ({ caller }) func submitContactInfo(contact : ContactInfo) : async () {
    contacts.add(contact);
  };

  public shared ({ caller }) func deleteCourse(courseName : Text) : async () {
    let newCourses = courses.filter(func(c) { c != courseName });
    if (newCourses.size() == courses.size()) {
      Runtime.trap("Course not found");
    };
    courses.clear();
    courses.addAll(newCourses.values());
  };

  public query ({ caller }) func getCourseNames() : async [Text] {
    courses.toArray().sort();
  };

  public query ({ caller }) func getContacts() : async [ContactInfo] {
    contacts.toArray().sort();
  };
};
