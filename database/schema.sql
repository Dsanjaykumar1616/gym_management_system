-- Database Creation
-- Note: Oracle uses a schema per user, so "USE gym_management" is not applicable in the same way.
-- Ensure you are connected to the correct schema/user before running these commands.
-- Since you are getting ORA-02000 for "IDENTITY", you are running an older Oracle version (< 12c). 
-- This updated schema uses the compatible SEQUENCE and TRIGGER method to auto-increment IDs.

-- 1. MEMBER Table
CREATE TABLE MEMBER (
    Member_ID NUMBER PRIMARY KEY,
    Name VARCHAR2(100) NOT NULL,
    Phone_No VARCHAR2(20) NOT NULL,
    Join_Date DATE NOT NULL,
    Membership_Status VARCHAR2(20) DEFAULT 'Active' CHECK (Membership_Status IN ('Active', 'Inactive', 'Expired'))
);

CREATE SEQUENCE member_seq START WITH 1 INCREMENT BY 1;

CREATE OR REPLACE TRIGGER member_bir 
BEFORE INSERT ON MEMBER 
FOR EACH ROW 
BEGIN
    SELECT member_seq.NEXTVAL INTO :new.Member_ID FROM DUAL;
END;
/

-- 2. TRAINER Table
CREATE TABLE TRAINER (
    Trainer_ID NUMBER PRIMARY KEY,
    Trainer_Name VARCHAR2(100) NOT NULL,
    Phone_Number VARCHAR2(20) NOT NULL,
    Specialization VARCHAR2(100)
);

CREATE SEQUENCE trainer_seq START WITH 1 INCREMENT BY 1;

CREATE OR REPLACE TRIGGER trainer_bir
BEFORE INSERT ON TRAINER
FOR EACH ROW
BEGIN
    SELECT trainer_seq.NEXTVAL INTO :new.Trainer_ID FROM DUAL;
END;
/

-- 3. PAYMENT Table
CREATE TABLE PAYMENT (
    Payment_ID NUMBER PRIMARY KEY,
    Payment_Date DATE NOT NULL,
    Amount NUMBER(10, 2) NOT NULL,
    Payment_Mode VARCHAR2(20) NOT NULL CHECK (Payment_Mode IN ('Cash', 'Card', 'UPI', 'Bank Transfer')),
    Member_ID NUMBER,
    FOREIGN KEY (Member_ID) REFERENCES MEMBER(Member_ID) ON DELETE CASCADE
);

CREATE SEQUENCE payment_seq START WITH 1 INCREMENT BY 1;

CREATE OR REPLACE TRIGGER payment_bir
BEFORE INSERT ON PAYMENT
FOR EACH ROW
BEGIN
    SELECT payment_seq.NEXTVAL INTO :new.Payment_ID FROM DUAL;
END;
/

-- 4. ATTENDANCE Table
CREATE TABLE ATTENDANCE (
    Attendance_ID NUMBER PRIMARY KEY,
    Attendance_Date DATE NOT NULL,
    Check_In_Time VARCHAR2(10) NOT NULL, -- Storing time as string (HH:MM AM/PM) or use TIMESTAMP
    Member_ID NUMBER,
    FOREIGN KEY (Member_ID) REFERENCES MEMBER(Member_ID) ON DELETE CASCADE
);

CREATE SEQUENCE attendance_seq START WITH 1 INCREMENT BY 1;

CREATE OR REPLACE TRIGGER attendance_bir
BEFORE INSERT ON ATTENDANCE
FOR EACH ROW
BEGIN
    SELECT attendance_seq.NEXTVAL INTO :new.Attendance_ID FROM DUAL;
END;
/

-- 5. WORKOUT_PLAN Table
CREATE TABLE WORKOUT_PLAN (
    Workout_ID NUMBER PRIMARY KEY,
    Workout_Type VARCHAR2(100) NOT NULL,
    Duration NUMBER NOT NULL, -- Duration in minutes
    Schedule VARCHAR2(100),
    Member_ID NUMBER,
    Trainer_ID NUMBER,
    FOREIGN KEY (Member_ID) REFERENCES MEMBER(Member_ID) ON DELETE CASCADE,
    FOREIGN KEY (Trainer_ID) REFERENCES TRAINER(Trainer_ID) ON DELETE SET NULL
);

CREATE SEQUENCE workout_plan_seq START WITH 1 INCREMENT BY 1;

CREATE OR REPLACE TRIGGER workout_plan_bir
BEFORE INSERT ON WORKOUT_PLAN
FOR EACH ROW
BEGIN
    SELECT workout_plan_seq.NEXTVAL INTO :new.Workout_ID FROM DUAL;
END;
/

-- 6. EQUIPMENT Table
CREATE TABLE EQUIPMENT (
    Equipment_ID NUMBER PRIMARY KEY,
    Equipment_Name VARCHAR2(100) NOT NULL,
    Quantity NUMBER DEFAULT 1 NOT NULL,
    Condition_Status VARCHAR2(20) DEFAULT 'Good' CHECK (Condition_Status IN ('New', 'Good', 'Needs Repair', 'Out of Service'))
);

CREATE SEQUENCE equipment_seq START WITH 1 INCREMENT BY 1;

CREATE OR REPLACE TRIGGER equipment_bir
BEFORE INSERT ON EQUIPMENT
FOR EACH ROW
BEGIN
    SELECT equipment_seq.NEXTVAL INTO :new.Equipment_ID FROM DUAL;
END;
/

-- 7. TRAINER_MEMBER Table
CREATE TABLE TRAINER_MEMBER (
    Trainer_ID NUMBER,
    Member_ID NUMBER,
    Assigned_Date DATE NOT NULL,
    PRIMARY KEY (Trainer_ID, Member_ID),
    FOREIGN KEY (Trainer_ID) REFERENCES TRAINER(Trainer_ID) ON DELETE CASCADE,
    FOREIGN KEY (Member_ID) REFERENCES MEMBER(Member_ID) ON DELETE CASCADE
);

-- 8. MEMBER_PHONE Table
CREATE TABLE MEMBER_PHONE (
    Member_ID NUMBER,
    Phone_Number VARCHAR2(20),
    PRIMARY KEY (Member_ID, Phone_Number),
    FOREIGN KEY (Member_ID) REFERENCES MEMBER(Member_ID) ON DELETE CASCADE
);

COMMIT;
