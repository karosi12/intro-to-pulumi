import * as pulumi from "@pulumi/pulumi";
import * as aws from "@pulumi/aws";

const example = new aws.s3.Bucket("example", {
    bucket: "my-tf-test-bucket-sbdsjndjs", // Bucket names must be globally unique
    tags: {
        Name: "My bucket",
        Environment: "Dev",
    },
});

export const bucketName = example.id;

