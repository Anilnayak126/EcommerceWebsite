from urllib.parse import quote

from django.conf import settings
from storages.backends.s3 import S3Storage


class MediaStorage(S3Storage):
    bucket_name = settings.AWS_STORAGE_BUCKET_NAME
    default_acl = None
    file_overwrite = False
    custom_domain = None

    def url(self, name, parameters=None, expire=None, http_method=None):
        normalized_name = self._normalize_name(self._clean_name(name))
        quoted_name = quote(normalized_name)
        return f"{settings.MINIO_PUBLIC_MEDIA_URL.rstrip('/')}/{quoted_name}"
