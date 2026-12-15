package com.lotuswolf.backend.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;


public class IntakeSubmissionDTO {

    // Applicant info (saved to User and Client)
    @NotBlank @Size(max = 40)
    private String firstName;
    @NotBlank @Size(max = 40)
    private String lastName;
    @Size(max = 40)
    private String preferredName;
    @NotBlank @Pattern(regexp = PHONE)
    private String phone;
    @NotBlank @Email @Size(max = 100)
    private String email;
    @NotBlank @Size(max = 100)
    private String address;
    @NotBlank @Size(max = 50)
    private String city;
    @NotBlank @Pattern(regexp = "^\\s*[A-Za-z]{2}\\s*$")
    private String state;
    @NotBlank @Pattern(regexp = "^\\s*\\d{5}\\s*$")
    private String zipCode;

    // Service dog readiness (Yes/No answers arrive as "Yes" or "No")
    @NotBlank
    private String ownedDog;
    @NotBlank @Size(max = 50)
    private String dailyCare;
    @NotBlank
    private String participateTraining;
    @NotBlank
    private String commitment;
    @NotBlank @Size(max = 50)
    private String understandingCommitment;
    @NotBlank
    private String homeCommitment;
    @NotBlank @Size(max = 50)
    private String dogCare;
    @NotBlank @Size(max = 50)
    private String householdSupport;
    @NotBlank
    private String ruleFollowing;

    // Short answers
    @NotBlank @Size(max = 500)
    private String biggestChallenge;
    @NotBlank @Size(max = 500)
    private String successfulSupport;
    @NotBlank @Size(max = 500)
    private String receiveReady;

    // Support network
    @NotBlank @Size(max = 50)
    private String liveWith;
    @NotBlank @Size(max = 50)
    private String stableLiving;
    @NotBlank @Size(max = 80)
    private String emergencyName;
    @NotBlank @Pattern(regexp = PHONE)
    private String emergencyPhone;

    // Therapist
    @NotBlank
    private String hasTherapist;
    @NotBlank @Size(max = 80)
    private String therapistName;
    @NotBlank @Pattern(regexp = PHONE)
    private String therapistPhone;

    private static final String PHONE = "^\\s*\\d{3}-?\\d{3}-?\\d{4}\\s*$";
    public IntakeSubmissionDTO() {
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getPreferredName() {
        return preferredName;
    }

    public void setPreferredName(String preferredName) {
        this.preferredName = preferredName;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getZipCode() {
        return zipCode;
    }

    public void setZipCode(String zipCode) {
        this.zipCode = zipCode;
    }

    public String getOwnedDog() {
        return ownedDog;
    }

    public void setOwnedDog(String ownedDog) {
        this.ownedDog = ownedDog;
    }

    public String getDailyCare() {
        return dailyCare;
    }

    public void setDailyCare(String dailyCare) {
        this.dailyCare = dailyCare;
    }

    public String getParticipateTraining() {
        return participateTraining;
    }

    public void setParticipateTraining(String participateTraining) {
        this.participateTraining = participateTraining;
    }

    public String getCommitment() {
        return commitment;
    }

    public void setCommitment(String commitment) {
        this.commitment = commitment;
    }

    public String getUnderstandingCommitment() {
        return understandingCommitment;
    }

    public void setUnderstandingCommitment(String understandingCommitment) {
        this.understandingCommitment = understandingCommitment;
    }

    public String getHomeCommitment() {
        return homeCommitment;
    }

    public void setHomeCommitment(String homeCommitment) {
        this.homeCommitment = homeCommitment;
    }

    public String getDogCare() {
        return dogCare;
    }

    public void setDogCare(String dogCare) {
        this.dogCare = dogCare;
    }

    public String getHouseholdSupport() {
        return householdSupport;
    }

    public void setHouseholdSupport(String householdSupport) {
        this.householdSupport = householdSupport;
    }

    public String getRuleFollowing() {
        return ruleFollowing;
    }

    public void setRuleFollowing(String ruleFollowing) {
        this.ruleFollowing = ruleFollowing;
    }

    public String getBiggestChallenge() {
        return biggestChallenge;
    }

    public void setBiggestChallenge(String biggestChallenge) {
        this.biggestChallenge = biggestChallenge;
    }

    public String getSuccessfulSupport() {
        return successfulSupport;
    }

    public void setSuccessfulSupport(String successfulSupport) {
        this.successfulSupport = successfulSupport;
    }

    public String getReceiveReady() {
        return receiveReady;
    }

    public void setReceiveReady(String receiveReady) {
        this.receiveReady = receiveReady;
    }

    public String getLiveWith() {
        return liveWith;
    }

    public void setLiveWith(String liveWith) {
        this.liveWith = liveWith;
    }

    public String getStableLiving() {
        return stableLiving;
    }

    public void setStableLiving(String stableLiving) {
        this.stableLiving = stableLiving;
    }

    public String getEmergencyName() {
        return emergencyName;
    }

    public void setEmergencyName(String emergencyName) {
        this.emergencyName = emergencyName;
    }

    public String getEmergencyPhone() {
        return emergencyPhone;
    }

    public void setEmergencyPhone(String emergencyPhone) {
        this.emergencyPhone = emergencyPhone;
    }

    public String getHasTherapist() {
        return hasTherapist;
    }

    public void setHasTherapist(String hasTherapist) {
        this.hasTherapist = hasTherapist;
    }

    public String getTherapistName() {
        return therapistName;
    }

    public void setTherapistName(String therapistName) {
        this.therapistName = therapistName;
    }

    public String getTherapistPhone() {
        return therapistPhone;
    }

    public void setTherapistPhone(String therapistPhone) {
        this.therapistPhone = therapistPhone;
    }
}