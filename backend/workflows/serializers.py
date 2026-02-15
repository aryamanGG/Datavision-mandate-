from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Workflow, WorkflowStep
from users.serializers import UserSerializer


class WorkflowStepSerializer(serializers.ModelSerializer):
    class Meta:
        model = WorkflowStep
        fields = '__all__'


class WorkflowSerializer(serializers.ModelSerializer):
    created_by_details = UserSerializer(source='created_by', read_only=True)
    assigned_to_details = UserSerializer(source='assigned_to', read_only=True)
    steps = WorkflowStepSerializer(many=True, read_only=True)
    steps_count = serializers.IntegerField(source='steps.count', read_only=True)
    completed_steps_count = serializers.SerializerMethodField()

    class Meta:
        model = Workflow
        fields = '__all__'
        read_only_fields = ('created_by', 'created_at', 'updated_at')
        extra_kwargs = {
            'assigned_to': {'required': False, 'allow_null': True}
        }

    def get_completed_steps_count(self, obj):
        return obj.steps.filter(is_completed=True).count()


class WorkflowStepCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = WorkflowStep
        fields = '__all__'
