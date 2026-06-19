from rest_framework.permissions import BasePermission

class IsPortfolioOwner(BasePermission):
    def has_object_permission(self, request, view, obj):
        if hasattr(obj, 'portfolio'):
            return obj.portfolio.user_id == request.user.id
        if hasattr(obj, 'user'):
            return obj.user_id == request.user.id
        return False
