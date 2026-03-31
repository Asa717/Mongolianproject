package com.translate.entity;

import javax.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "levels")
public class Level {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String description;

    @Column(name = "order_num")
    private Integer orderNum;
}
