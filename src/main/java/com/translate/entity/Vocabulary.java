package com.translate.entity;

import javax.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "vocabularies")
public class Vocabulary {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "level_id", nullable = false)
    private Long levelId;

    @Column(nullable = false)
    private String mongolian;

    @Column(nullable = false)
    private String chinese;

    private String pronunciation;
    
    // 错误选项，用逗号分隔
    @Column(name = "wrong_options")
    private String wrongOptions;
}
