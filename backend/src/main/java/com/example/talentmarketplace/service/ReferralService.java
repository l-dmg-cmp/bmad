package com.example.talentmarketplace.service;

import com.example.talentmarketplace.entity.Referral;
import com.example.talentmarketplace.repository.ReferralRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class ReferralService {

    private final ReferralRepository referralRepository;

    @Autowired
    public ReferralService(ReferralRepository referralRepository) {
        this.referralRepository = referralRepository;
    }

    public Page<Referral> getAllReferrals(Pageable pageable) {
        return referralRepository.findAll(pageable);
    }
}