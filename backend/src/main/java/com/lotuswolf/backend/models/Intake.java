package com.lotuswolf.backend.models;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.Objects;

@Entity
@Table(name = "client_intake")
public class Intake {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne
    @JoinColumn(name = "client_id")
    @JsonManagedReference
    private Client client;

    @Column(length = 20)
    private String status;

    @Column(updatable = false)
    @CreationTimestamp
    private LocalDateTime submittedAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    @Column(length = 1000)
    private String adminNotes;

    // Service dog readiness
    private Boolean ownedDog;

    @Column(length = 50)
    private String dailyCare;

    private Boolean participateTraining;

    private Boolean commitment;

    @Column(length = 50)
    private String understandingCommitment;

    private Boolean homeCommitment;

    @Column(length = 50)
    private String dogCare;

    @Column(length = 50)
    private String householdSupport;

    private Boolean ruleFollowing;

    // Short answers
    @Column(length = 500)
    private String biggestChallenge;

    @Column(length = 500)
    private String successfulSupport;

    @Column(length = 500)
    private String receiveReady;

    // Support network
    @Column(length = 50)
    private String liveWith;

    @Column(length = 50)
    private String stableLiving;

    @Column(length = 80)
    private String emergencyName;

    @Column(length = 20)
    private String emergencyPhone;

    // Therapist
    private Boolean hasTherapist;

    @Column(length = 80)
    private String therapistName;

    @Column(length = 20)
    private String therapistPhone;


    public Intake() {
    }

    public int getId() {
        return id;
    }

    public Client getClient() {
        return client;
    }

    public void setClient(Client client) {
        this.client = client;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public Boolean getOwnedDog() {
        return ownedDog;
    }

    public void setOwnedDog(Boolean ownedDog) {
        this.ownedDog = ownedDog;
    }

    public String getDailyCare() {
        return dailyCare;
    }

    public void setDailyCare(String dailyCare) {
        this.dailyCare = dailyCare;
    }

    public Boolean getParticipateTraining() {
        return participateTraining;
    }

    public void setParticipateTraining(Boolean participateTraining) {
        this.participateTraining = participateTraining;
    }

    public Boolean getCommitment() {
        return commitment;
    }

    public void setCommitment(Boolean commitment) {
        this.commitment = commitment;
    }

    public String getUnderstandingCommitment() {
        return understandingCommitment;
    }

    public void setUnderstandingCommitment(String understandingCommitment) {
        this.understandingCommitment = understandingCommitment;
    }

    public Boolean getHomeCommitment() {
        return homeCommitment;
    }

    public void setHomeCommitment(Boolean homeCommitment) {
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

    public Boolean getRuleFollowing() {
        return ruleFollowing;
    }

    public void setRuleFollowing(Boolean ruleFollowing) {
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

    public Boolean getHasTherapist() {
        return hasTherapist;
    }

    public void setHasTherapist(Boolean hasTherapist) {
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

    public String getAdminNotes() {
        return adminNotes;
    }

    public void setAdminNotes(String adminNotes) {
        this.adminNotes = adminNotes;
    }

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass()) return false;
        Intake intake = (Intake) o;
        return id == intake.id;
    }

    @Override
    public int hashCode() {
        return Objects.hashCode(id);
    }
}




