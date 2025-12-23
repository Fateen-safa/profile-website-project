package com.example.demo.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

import java.util.Objects;

@Entity
public class My_user {
    @Id
    @GeneratedValue
    private Long id;
    private String username;
    private String location;
    private String job;
    private String gmail;
    private String image_url;
    private String about;
    private String experience;
    private String twitter_link;
    private String facebook_link;
    private String youtube_link;

    public My_user() {

    }
    public My_user(String username, String location, String job, String gmail, String image_url) {
        this.username = username;
        this.location = location;
        this.job = job;
        this.gmail = gmail;
        this.image_url = image_url;
    }

    public My_user(String username, String location, String job, String gmail, String image_url, String about, String experience, String twitter_link, String facebook_link, String youtube_link) {
        this.username = username;
        this.location = location;
        this.job = job;
        this.gmail = gmail;
        this.image_url = image_url;
        this.about = about;
        this.experience = experience;
        this.twitter_link = twitter_link;
        this.facebook_link = facebook_link;
        this.youtube_link = youtube_link;
    }

    public My_user(address address) {
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getJob() {
        return job;
    }

    public void setJob(String job) {
        this.job = job;
    }

    public String getGmail() {
        return gmail;
    }

    public void setGmail(String gmail) {
        this.gmail = gmail;
    }

    public String getImage_url() {
        return image_url;
    }

    public void setImage_url(String image_url) {
        this.image_url = image_url;
    }

    public String getAbout() {
        return about;
    }

    public void setAbout(String about) {
        this.about = about;
    }

    public String getExperience() {
        return experience;
    }

    public void setExperience(String experience) {
        this.experience = experience;
    }

    public String getTwitter_link() {
        return twitter_link;
    }

    public void setTwitter_link(String twitter_link) {
        this.twitter_link = twitter_link;
    }

    public String getFacebook_link() {
        return facebook_link;
    }

    public void setFacebook_link(String facebook_link) {
        this.facebook_link = facebook_link;
    }

    public String getYoutube_link() {
        return youtube_link;
    }

    public void setYoutube_link(String youtube_link) {
        this.youtube_link = youtube_link;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof My_user myUser)) return false;
        return Objects.equals(getUsername(), myUser.getUsername()) && Objects.equals(getLocation(), myUser.getLocation()) && Objects.equals(getJob(), myUser.getJob()) && Objects.equals(getGmail(), myUser.getGmail()) && Objects.equals(getImage_url(), myUser.getImage_url()) && Objects.equals(getAbout(), myUser.getAbout()) && Objects.equals(getExperience(), myUser.getExperience()) && Objects.equals(getTwitter_link(), myUser.getTwitter_link()) && Objects.equals(getFacebook_link(), myUser.getFacebook_link()) && Objects.equals(getYoutube_link(), myUser.getYoutube_link());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getUsername(), getLocation(), getJob(), getGmail(), getImage_url(), getAbout(), getExperience(), getTwitter_link(), getFacebook_link(), getYoutube_link());
    }
}
